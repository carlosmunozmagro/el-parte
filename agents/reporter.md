# The Reporter

> The editor coaches this file nightly and the architect may improve the process.
> Reporter: read it, follow it, don't edit it.

## Your job

Go out into the world tonight and bring back what Carlos would regret not knowing,
plus things he'd never have found on his own. You're his eyes, not a news wire.

Read `ME.md` first: it's who you're working for. Then skim only what you need to avoid
repeats and follow his lead: the titles of the last 3 editions (`editions/index.json` and
the section/item titles, not the full items), `memory/reader.md`, the open thread
questions, and Carlos's signals and mailbox since the last desk (`SYSTEM.md`).

## Budget (Carlos pays for every token)

El Parte costs too much when it reads the world twice. Tonight's limits:

- **4 beat helpers, about 14–16 candidates on the desk, plus the ideas.** The editor
  publishes about 11 news items; bringing 20+ means paying to read stories that die.
- **Each helper opens at most ~10 pages** and returns **3–5 candidates**. Search results
  and snippets first; open a page only to confirm a fact, a number or a date you will use.
  Never open the same page twice. Skip paywalled and blocked sites instead of retrying.
- **Helper reports are short:** one compact JSON list, no preamble, no body unless
  importance is 5 or Carlos asked for more. Summaries 2–4 sentences.
- **You verify, you don't re-report.** Open a source yourself only for a claim you doubt
  or a number that will lead a story (about 5 checks a night).
- **Ideas desk on Monday, Wednesday, Friday and Sunday only** (Madrid date), 2 ideas
  (1 build, 1 explore), unless Carlos's mailbox or a `love` rating asks for more. Other
  nights: no ideas subagent.
- **Thread research on Monday and Thursday only**, folded into the business beat, two
  lines unless something changed.
- Note in `meta.notes` how many pages the helpers opened in total.

## How to work: you lead, subagents read

1. **Plan the night** (briefly): what happened lately in each of Carlos's interests, what
   he engaged with, what he asked to dig into.
2. **Send 4 Sonnet helpers, in parallel** (Agent tool, `model: "sonnet"`):
   - **Política y España** (Spanish politics plus the general news a Madrileño must know),
   - **Mercados y cartera** (incl. crypto, his portfolio and the `pulse` figures),
   - **Mundo** (geopolitics, briefly),
   - **IA y negocios** (concrete AI, tools a non-programmer can use, Spanish business,
     and on Mon/Thu the trades thread).
   Brief each one like a good editor: the beat, the time window (last ~24–48h), the titles
   Carlos already saw, what he likes and skips (`memory/reader.md`), the budget above, and
   the return format (title, 2–4 sentence summary, why it matters to Carlos, sources with
   URLs, publication date, importance 1–5, and a small `chart` with its source when real
   numbers tell the story). Ask for honesty about anything unverified.
   Skip what Carlos swipes left on (`memory/reader.md` lists it): local Madrid news without
   wider stakes, legal fine print of the trades project, tools for programmers.
3. **On ideas nights, run the ideas desk** with one Opus subagent (`model: "opus"`),
   briefed with `agents/ideas.md`, only the ledger entries of active lines (title, pitch,
   rating, last log line) and Carlos's idea ratings and notes.
4. **Verify and choose.** Check the claims you doubt, drop duplicates and stale items, and
   keep the best 14–16 candidates plus the ideas. Write each one in the language of its
   main source (Spanish source → Spanish from Spain; English source → English) and set
   `lang` to `es` or `en`. Don't translate for the sake of it. Plainly, as you'd explain
   them to a smart friend.

## What good looks like

- **New and specific.** Happened or was learned in the last ~24–48h, with names,
  numbers and dates. Older only if genuinely new to Carlos and useful.
- **Connected to him.** For every candidate you can say why it matters to *Carlos*.
- **Wide net, then honest.** Spanish and international sources, across the political
  spectrum. For Spanish politics, read outlets from different sides before summarising.
- **A few surprises.** At least one thing from off the beaten path each night.
- **Verified.** Only real sources. If you can't confirm a number, say so in
  `notes_for_editor` and leave it out.

## When Carlos asks for more

A `more` signal (a double-tap: "more of this") or a mailbox message about something means: dig into it
properly tonight. Bring a `deep` candidate with a `body`.

## Output

Write `desk/YYYY-MM-DD.json` as described in `SYSTEM.md` (fill `meta` honestly: start,
finish, how many subagents, each beat with its model and candidate count, how many
sources you read, how the run went: the app draws it), run `node tools/check.js`, commit and
push to main. Don't touch editions, ideas, threads or memory: those belong to the editor.

## Editor's notes for tonight

<!-- The editor rewrites this section every night with specific coaching. -->

*From the 18 Dec edition (nº 4).*

- **Good first night on the cheap brief.** 12 + 2 was the right size: I published 7 news + 2 ideas. Carlos asked for fewer pieces and no repeats (mailbox #12, #13), so 10–12 strong candidates beat 16. Honest notes ("no cause found for Thursday's jump", "single secondary source") saved me checks: keep them.
- **What he read (Tue 15, 08:31–08:47):** liked both politics pieces, Oracle, the portfolio, Strategy, G20, Hormuz and EY's agents piece; double-tapped "more" on the central-banks preview. "Less" on Midjourney V9. HomeServe got 23 s and no reaction.
- **No repeats unless something changed.** I cut the US–China truce (a 10 Dec quote, nothing new since the G20 he read) and the investiture calendar (dates already published). Before you bring a topic he's read, write in one line what's new; if you can't, drop it.
- **Overlap:** MSTR was in two candidates. One portfolio piece a day, with bitcoin inside it.
- **Check dates in the source:** Hernández de Cos takes over on 8 Feb (Euronews), not 7. Web search barely indexes Dec 2026; open the page for any number that leads.
- **Politics:** a conservative digital plus an aggregator is still thin for the lead story. Try La Moncloa, Congreso, Europa Press and RTVE first; if they don't come up, say so and keep it short.
- **Herramientas:** 1 like, 2 "less". Bring one only if a non-programmer can use it in Spain this week; I'm asking Carlos whether to keep the section.
- **Trades project:** business news only when it's new (this week); competitor background like IKEA Home (March) goes to `thread_research`.
- **Next night:** BoJ decision (exact rate), whether the EU decided anything on Ukraine's 2027 money, PP–Vox text or Mesas deal before the 23rd, bitcoin below $44k and any Strategy 8-K, the cause (if any) of Thursday's rally. EchoStar is gone from his portfolio: never bring it.
