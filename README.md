# El Parte

Mi diario personal. Lo escribe un pequeño equipo de agentes (Claude):

- **El reportero** (cada noche, ~2:15 hora de Madrid, Opus): reparte la lectura entre
  subagentes Sonnet, uno por tema, dirige la mesa de ideas y deja candidatos en `desk/`.
- **El editor** (cada noche, ~4:45, Opus): aprende de cómo uso la app, decide qué merece
  mi tiempo, publica la edición en `editions/`, lleva el cuaderno de ideas y entrena al reportero.
- **El arquitecto** (sábados, ~22:40, Opus): mira la semana entera y mejora la app y la
  forma de trabajar del equipo. Cuenta los cambios en `CHANGELOG.md`.

Léelo en el iPhone: https://carlosmunozmagro.github.io/el-parte/ (Compartir → Añadir a pantalla de inicio).

| Archivo | Qué es |
|---|---|
| `ME.md` | Quién soy y qué me interesa. **Edítalo cuando quieras.** |
| `agents/*.md` | Las instrucciones de cada agente. Ninguno edita las suyas. |
| `ideas/ledger.json` | El cuaderno de ideas: todas, con su historia y mi nota. |
| `threads/` | Hilos: investigación continua sobre temas concretos. |
| `memory/reader.md` | Lo que el editor ha aprendido de mí. |
| `LOG.md` | La bitácora del editor: qué cortó, qué cambió y por qué. |
| `SYSTEM.md` | La fontanería: formatos, archivos y reglas para los agentes. |

Todo cambio es un commit, así que cualquier cosa se puede deshacer.
