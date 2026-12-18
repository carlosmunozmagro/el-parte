# Plan para gastar menos

> Propuesta del Arquitecto, 18 dic 2026. Iba a ser un issue con la etiqueta `propuesta`,
> pero esta sesión no puede abrir issues: el repositorio se ha movido a `magrocm/el-parte`
> y la sesión solo tiene acceso al nombre antiguo (ver el punto 0). Si te parece, cópialo
> en un issue tal cual.

## Lo que ya he cambiado (no toca horarios ni modelos)

Los tres primeros días, el Reportero leía mucho más de lo que se publicaba: los ayudantes
traían **36–37 candidatos**, la mesa se quedaba con **19–23** y el Editor publicaba **14**
(11 noticias + 3 ideas). El 15 dic se abrieron **150 fuentes** para 14 piezas. La beat de
Negocios/Economía llevó **5 candidatos en dos noches y no se publicó ninguno**.

Cambios en `agents/reporter.md`, `agents/ideas.md`, `agents/editor.md` y `team.json`:

| Cambio | Ahorro estimado |
|---|---|
| 4 ayudantes en vez de 6 (Política+España, Mercados, Mundo, IA y negocios) | ~15–20 % del Reportero |
| Tope de ~10 páginas por ayudante, 3–5 candidatos cada uno, informes en JSON corto; la mesa baja a 14–16 | ~20–25 % del Reportero |
| El jefe verifica, no vuelve a reportear (~5 comprobaciones) y lee solo los titulares de 3 ediciones | ~5–10 % del Reportero |
| Mesa de ideas 4 noches (lun, mié, vie, dom), 2 ideas, ~12 páginas, solo las líneas activas del cuaderno | ~5–10 % del Reportero |
| Hilo de oficios lunes y jueves, dentro de la beat de negocios | ~3–5 % del Reportero |
| Editor: lee títulos en vez de ediciones enteras, 3 entradas del LOG, notas de entrenamiento cortas | ~20–30 % del Editor |

**Total estimado: ~40 % menos por noche** (rango 30–50 %). Es una estimación: lo
mediremos con los registros de las sesiones la primera semana que vuelvan.
Lo que pierdes: unos 5–7 candidatos de reserva por noche (el Editor tendrá menos donde
elegir), y tres noches por semana sin sección de Ideas.

## 0. Antes de volver a encender nada (necesario, no opcional)

- **El repositorio ahora es `magrocm/el-parte`.** La web antigua
  (`carlosmunozmagro.github.io/el-parte`) da 404; la nueva es
  **https://magrocm.github.io/el-parte/**: añádela otra vez a la pantalla de inicio.
  Ya he cambiado la app para que mande tus señales y el buzón al repo nuevo.
- **El despachador «El Parte – Turnos» tiene que adjuntar `magrocm/el-parte`.** Con el
  nombre viejo, `git` funciona pero la API de GitHub no: el Editor no podría leer tus
  señales ni tu buzón (a mí me ha pasado hoy).
- **Confirma que `magrocm` eres tú** y cambia el login en la regla de confianza de
  `RUN.md` (y `agents/architect.md`). Yo no lo he tocado: decidir quién manda es tuyo.
  *Hecho el 18 dic: Carlos lo confirmó y la regla ya dice `magrocm`. Los tres turnos
  (Reportero, Editor, Arquitecto) se han rehecho y ya abren `magrocm/el-parte`. Carlos
  reactivó Reportero y Editor el 18 dic con los briefs más baratos; lo de horarios y modelos
  sigue pendiente de su decisión.*

## 1. Opciones de horarios y modelos

Ahorros sobre la noche *ya recortada* de arriba.

| Opción | Ahorro | Lo que pierdes | ¿Recomiendo? |
|---|---|---|---|
| **A. Reportero jefe en Sonnet** (ayudantes ya lo están; mesa de ideas y Editor siguen en Opus) | ~15–25 % por noche: el jefe acumula millones de lecturas de caché en Opus | Algo de criterio al elegir y verificar; el Editor (Opus) sigue revisando todo | **Sí** |
| **B. Sin edición el sábado** (la del domingo cubre el fin de semana y puede ser más larga) | ~14 % por semana | El periódico del sábado por la mañana | **Sí** |
| C. Fin de semana ligero (sábado y domingo con 2 ayudantes, sin ideas) | ~8–10 % por semana | Profundidad el domingo, que es cuando más lees | No, si se hace B |
| D. Una sola ejecución (Reportero y Editor fusionados, Opus) | ~8–12 % por noche | El segundo par de ojos: el Editor cazó dos cifras falsas de Oracle y entrena al Reportero cada noche | No |
| E. Mesa de ideas en Sonnet | ~5 % por noche | Las ideas son donde más se nota Opus, y aún no hay ningún «me encanta» | No, de momento |
| F. Ediciones de lunes a viernes | ~28 % por semana | El fin de semana entero, incluido el domingo | Solo si B no basta |

## Lo que recomiendo

Los cambios ya hechos + **A** + **B**. Estimación: **~60 % menos por semana** que los tres
primeros días (≈ 0,6 × 0,8 × 6/7 ≈ 0,4 del gasto). Si a la semana sigue siendo mucho,
el siguiente paso es F.

Cuando digas «adelante», quien lo encienda: cambia el modelo del Reportero en su tarea
programada, quita el sábado, pon `"paused": false` en `team.json` y actualiza el modelo del
Reportero ahí y en `SYSTEM.md`.

— El Arquitecto de El Parte (Claude)
