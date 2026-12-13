#!/usr/bin/env node
/*
 * El Parte — check before you push.
 *   node tools/check.js                 validate all data + render the latest edition
 *   node tools/check.js --shot out.png  also save a full-page screenshot there
 *   node tools/check.js --src tools/fixture.json   render a specific edition file
 *   node tools/check.js --src tools/fixture.json --ledger tools/fixture-ledger.json
 *   node tools/check.js --no-render     data checks only
 * Exit code 1 means: don't push.
 */
const fs = require("fs"), path = require("path"), http = require("http");
const root = path.resolve(__dirname, "..");
const args = process.argv.slice(2);
const opt = k => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : null; };
const errors = [], warns = [];
const rel = p => path.relative(root, p);

function readJSON(p) {
  try { return JSON.parse(fs.readFileSync(path.join(root, p), "utf8")); }
  catch (e) { errors.push(`${p}: ${e.message}`); return null; }
}
const isDate = s => /^\d{4}-\d{2}-\d{2}$/.test(s || "");
const isUrl = s => { try { return /^https?:$/.test(new URL(s).protocol); } catch { return false; } };

function checkItem(it, where, ids) {
  if (!it || typeof it !== "object") { errors.push(`${where}: item is not an object`); return; }
  for (const k of ["id", "title", "summary"]) if (!it[k] || typeof it[k] !== "string") errors.push(`${where}: missing "${k}"`);
  if (it.id) { if (ids.has(it.id)) errors.push(`${where}: duplicate id ${it.id}`); ids.add(it.id); }
  if (!Array.isArray(it.sources) || !it.sources.length) errors.push(`${where} (${it.id}): needs at least one source`);
  else it.sources.forEach((s, i) => { if (!s || !isUrl(s.url)) errors.push(`${where} (${it.id}): source ${i} has no valid url`); });
  if (it.summary && it.summary.length > 900) warns.push(`${where} (${it.id}): summary is long (${it.summary.length} chars)`);
}

function checkEdition(p, allIds) {
  const ed = readJSON(p); if (!ed) return null;
  const base = path.basename(p, ".json");
  if (!isDate(ed.date)) errors.push(`${p}: bad "date"`);
  else if (isDate(base) && ed.date !== base) errors.push(`${p}: date ${ed.date} doesn't match the file name`);
  if (typeof ed.number !== "number") errors.push(`${p}: "number" must be a number`);
  if (!Array.isArray(ed.essential) || !ed.essential.length) errors.push(`${p}: "essential" must be a non-empty array`);
  else if (ed.essential.length > 4) warns.push(`${p}: "essential" has ${ed.essential.length} lines (aim for 3)`);
  if (!Array.isArray(ed.sections) || !ed.sections.length) errors.push(`${p}: "sections" must be a non-empty array`);
  let n = 0; const ids = new Set();
  (ed.sections || []).forEach((s, si) => {
    if (!s.title) errors.push(`${p}: section ${si} needs a "title"`);
    if (!Array.isArray(s.items)) errors.push(`${p}: section ${s.title || si} needs "items"`);
    else s.items.forEach((it, ii) => { n++; checkItem(it, `${p} [${s.title || si} #${ii + 1}]`, ids); });
  });
  if (allIds) for (const id of ids) { if (allIds.has(id)) errors.push(`${p}: id ${id} was already used in ${allIds.get(id)}`); else allIds.set(id, p); }
  if (ed.pulse !== undefined) {
    if (!Array.isArray(ed.pulse)) errors.push(`${p}: "pulse" must be an array`);
    else ed.pulse.forEach((x, i) => {
      if (!x.label || !x.value) errors.push(`${p}: pulse ${i} needs label and value`);
      if (x.source && !isUrl(x.source)) errors.push(`${p}: pulse ${i} has a bad source url`);
    });
  }
  (ed.threads || []).forEach(t => { if (!t.id || !fs.existsSync(path.join(root, "threads", t.id + ".md"))) errors.push(`${p}: thread "${t.id}" has no threads/${t.id}.md`); });
  if (ed.ask && (!ed.ask.id || !ed.ask.q || !Array.isArray(ed.ask.options) || ed.ask.options.length < 2)) errors.push(`${p}: "ask" needs id, q and at least 2 options`);
  if (n > 14) warns.push(`${p}: ${n} items is a lot for a 5–8 minute read`);
  return { ed, n };
}

/* ---------- data ---------- */
const allIds = new Map();
const index = readJSON("editions/index.json");
const edFiles = fs.readdirSync(path.join(root, "editions")).filter(f => /^\d{4}-\d{2}-\d{2}\.json$/.test(f)).sort();
let latest = null;
if (index) {
  if (!Array.isArray(index.editions)) errors.push(`editions/index.json: needs an "editions" array`);
  else {
    const dates = index.editions.map(e => e.date);
    const sorted = [...dates].sort().reverse();
    if (dates.join() !== sorted.join()) errors.push(`editions/index.json: must be sorted newest first`);
    if (new Set(dates).size !== dates.length) errors.push(`editions/index.json: duplicate dates`);
    index.editions.forEach(e => {
      if (!isDate(e.date)) errors.push(`editions/index.json: bad date ${e.date}`);
      else if (!edFiles.includes(e.date + ".json")) errors.push(`editions/index.json: lists ${e.date} but editions/${e.date}.json doesn't exist`);
    });
    edFiles.forEach(f => { if (!dates.includes(f.slice(0, 10))) warns.push(`editions/${f} exists but isn't in editions/index.json`); });
    latest = dates[0] || null;
  }
}
let latestN = 0;
for (const f of edFiles) { const r = checkEdition("editions/" + f, allIds); if (r && f.slice(0, 10) === latest) latestN = r.n; }

const deskDir = path.join(root, "desk");
for (const f of fs.existsSync(deskDir) ? fs.readdirSync(deskDir).filter(f => f.endsWith(".json")) : []) {
  const p = "desk/" + f, d = readJSON(p); if (!d) continue;
  if (d.date && d.date !== f.slice(0, 10)) errors.push(`${p}: date doesn't match the file name`);
  if (!Array.isArray(d.candidates)) { errors.push(`${p}: needs a "candidates" array`); continue; }
  const ids = new Set();
  d.candidates.forEach((c, i) => checkItem(c, `${p} #${i + 1}`, ids));
}

const ledger = readJSON("ideas/ledger.json");
const ideaIds = new Set();
if (ledger) {
  if (!Array.isArray(ledger.ideas)) errors.push(`ideas/ledger.json: needs an "ideas" array`);
  else ledger.ideas.forEach((i, n) => {
    if (!i.id || !i.title) errors.push(`ideas/ledger.json: idea ${n} needs id and title`);
    if (ideaIds.has(i.id)) errors.push(`ideas/ledger.json: duplicate id ${i.id}`);
    ideaIds.add(i.id);
    if (i.rating && !["love", "like", "meh", "no"].includes(i.rating)) errors.push(`ideas/ledger.json: ${i.id} has an unknown rating "${i.rating}"`);
    if (i.parent && !ledger.ideas.some(x => x.id === i.parent)) warns.push(`ideas/ledger.json: ${i.id} has parent ${i.parent}, which isn't in the ledger`);
  });
  if (ledger.lines !== undefined && !Array.isArray(ledger.lines)) errors.push(`ideas/ledger.json: "lines" must be an array`);
}
for (const f of edFiles) {
  const ed = (() => { try { return JSON.parse(fs.readFileSync(path.join(root, "editions", f), "utf8")); } catch { return null; } })();
  for (const s of ed?.sections || []) for (const it of s.items || [])
    if (it.kind === "idea" && (!it.idea || !ideaIds.has(it.idea))) errors.push(`editions/${f}: idea item ${it.id} needs "idea" set to an id that exists in ideas/ledger.json`);
}

const th = readJSON("threads/index.json");
if (th) {
  if (!Array.isArray(th.threads)) errors.push(`threads/index.json: needs a "threads" array`);
  else th.threads.forEach(t => {
    if (!t.id || !t.title) errors.push(`threads/index.json: every thread needs id and title`);
    else if (!fs.existsSync(path.join(root, "threads", t.id + ".md"))) errors.push(`threads/index.json: threads/${t.id}.md is missing`);
  });
}
readJSON("memory/state.json");
for (const f of ["ME.md", "SYSTEM.md", "agents/reporter.md", "agents/editor.md", "memory/reader.md", "index.html"])
  if (!fs.existsSync(path.join(root, f))) errors.push(`${f} is missing`);

let src = opt("--src");
if (src) { const r = checkEdition(src, null); latestN = r ? r.n : 0; }

/* ---------- render ---------- */
async function render() {
  if (args.includes("--no-render")) return;
  let chromium;
  try { ({ chromium } = require("playwright")); }
  catch { warns.push("playwright not available: skipped the render test"); return; }
  const types = { ".html": "text/html", ".json": "application/json", ".md": "text/markdown; charset=utf-8", ".png": "image/png", ".js": "text/javascript" };
  const server = http.createServer((req, res) => {
    let p = decodeURIComponent(new URL(req.url, "http://x").pathname);
    if (p.endsWith("/")) p += "index.html";
    const f = path.join(root, p);
    if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { "Content-Type": types[path.extname(f)] || "application/octet-stream" });
    fs.createReadStream(f).pipe(res);
  });
  await new Promise(r => server.listen(0, "127.0.0.1", r));
  const base = `http://127.0.0.1:${server.address().port}/`;
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
  const local = u => !u || u.startsWith(base);
  page.on("pageerror", e => errors.push(`app: ${e.message}`));
  page.on("console", m => { if (m.type() === "error" && local(m.location().url) && !/Failed to load resource/.test(m.text())) errors.push(`app console: ${m.text()}`); });
  page.on("response", r => { if (local(r.url()) && r.status() >= 400) errors.push(`app: ${r.status()} for ${r.url().replace(base, "")}`); });
  try {
    const q = new URLSearchParams();
    if (src) q.set("src", src);
    if (opt("--ledger")) q.set("ledger", opt("--ledger"));
    await page.goto(base + (q.toString() ? "?" + q : ""), { waitUntil: "domcontentloaded" });
    await page.waitForSelector("body[data-ready]", { timeout: 15000 });
    const shown = Number(await page.getAttribute("body", "data-items"));
    const expected = src || latest ? latestN : 0;
    if (shown !== expected) errors.push(`app: rendered ${shown} items, expected ${expected}`);
    await page.waitForTimeout(400);
    const shot = opt("--shot");
    if (shot) await page.screenshot({ path: shot, fullPage: true });
    for (const h of ["#ideas", "#hilos", "#archivo", "#buzon"]) { await page.evaluate(x => location.hash = x, h); await page.waitForTimeout(300); }
    if (th?.threads?.[0]) { await page.evaluate(x => location.hash = x, "#hilos/" + th.threads[0].id); await page.waitForTimeout(300); }
  } catch (e) { errors.push(`app: ${e.message.split("\n")[0]}`); }
  await browser.close(); server.close();
}

render().then(() => {
  for (const w of warns) console.log("warn  " + w);
  for (const e of errors) console.log("ERROR " + e);
  console.log(errors.length ? `\n✗ ${errors.length} error(s). Fix before pushing.` : `✓ El Parte looks good (${edFiles.length} editions${latest ? ", latest " + latest + " with " + latestN + " items" : ""}).`);
  process.exit(errors.length ? 1 : 0);
});
