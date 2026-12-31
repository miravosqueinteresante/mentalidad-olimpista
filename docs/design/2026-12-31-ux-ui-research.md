# Investigación de UX/UI 2026 y skills de diseño — Mentalidad Olimpista

- **Fecha:** 31/12/2026
- **Para qué:** insumos para mejorar el diseño de la app antes de reinstalar/publicar una versión nueva en el teléfono.
- **Alcance:** panorama UX/UI 2026, skills del ecosistema de agentes vigentes a diciembre de 2026 (skills.sh), diagnóstico del diseño actual y propuesta de dirección. No incluye todavía cambios de código de diseño.

## 1. Qué está pasando en UX/UI en 2026 (síntesis)

Fuentes: NN/g *State of UX in 2026* (16/01/2026), Jakob Nielsen *18 Predictions for 2026* (13/01/2026), Tubik *7 UI Design Trends of 2026* (17/03/2026), Design Centered Co. *UI Design Trends for 2026* (05/05/2026), Figma *Top Web Design Trends for 2026*, Stan.vision (10/03/2026).

| Tendencia 2026 | Qué dice | ¿Aplica a Mentalidad Olimpista? |
|---|---|---|
| **La UI ya no es el diferencial** | NN/g: con design systems e IA, la UI es más barata de producir; el valor está en el contenido, el criterio y la experiencia completa. | **Sí, como principio.** Nuestro foso es el contenido verificado (frases + planteles) y el ritual diario. La UI debe sostenerlos, no competir con ellos. |
| **IA generativa / GenUI y copilotos** | Interfaces que se arman en tiempo real según intención; el copiloto vive en paneles laterales, no secuestra el flujo. | **No.** La app es offline, sin backend ni IA por diseño; además el ritual diario necesita un lugar estable (memoria muscular). |
| **Movimiento con propósito** | Tubik cita a Emil Kowalski: el motion comunica estado y da confianza; «perceived reliability beats actual speed». Microinteracciones que confirman, no adornos. | **Sí.** Tiles que se dan vuelta, ENTER que se enciende cuando la fila está lista, shake de error, tarjeta de resultado. Con `prefers-reduced-motion` y duraciones cortas. |
| **Estética cruda / editorial** | Resurgimiento de grillas visibles, tipografía como protagonista, layouts esquemáticos y «raw aesthetics» (Tubik, Figma). | **Sí, ya vamos por ahí.** El concepto «programa de estadio editorial» (papel, tinta, dorado, serif Newsreader, folios 01/02) está alineado y conviene profundizarlo, no reemplazarlo. |
| **Navegación experimental** | Menús radiales, flujos tipo historia, overlays conversacionales (Figma). | **Parcial.** Una app de un solo propósito no necesita navegación exótica; sí un acceso más directo al juego y a «Cómo jugar». |
| **Inclusividad y control del usuario** | Menos animación impuesta, más opciones (reducir movimiento, daltonismo, contraste); accesibilidad como estándar. | **Sí.** Ya hay modo daltónico y `prefers-reduced-motion`; falta subir tamaños de microtexto, foco atrapado en modales y objetivos táctiles ≥44 px. |
| **Hiper-personalización / adaptativo** | Layouts que se reorganizan según comportamiento. | **No.** Sin tracking ni cuentas; misma experiencia para todos es parte de la propuesta. |
| **3D / UI espacial** | Profundidad y 3D ligero como jerarquía. | **No.** Costo de rendimiento y peso en gama baja/offline; sería ornamento. |
| **Interfaces «intencionalmente incompletas»** | Mostrar estructura, wireframes, datos crudos. | **Como recurso puntual:** la grilla del Wordle y los contadores tipo estadio ya van en esa línea. |

**Lectura para el proyecto:** las tendencias que más rinden son las que ya estaban en la visión (identidad editorial fuerte + motion con propósito + accesibilidad). Las tendencias de IA/GenUI/3D/personalización chocan con restricciones explícitas (sin terceros, offline, sin tracking) y no conviene perseguirlas.

## 2. Skills de diseño UX/UI vigentes (skills.sh, consultado 31/12/2026)

El registro [skills.sh](https://skills.sh/) (de Vercel Labs) es el paquete de skills más usado del ecosistema. Datos del leaderboard al 31/12/2026:

| Skill | Repo | Instalaciones | Qué aporta | Estado local | Veredicto |
|---|---|---|---|---|---|
| **frontend-design** | `anthropics/skills` | 1.3M | Dirección estética antes de codificar, tipografía, color, motion, anti-clichés de IA. | **Ya instalada** (versión local adaptada de la de Anthropic, con `DESIGN.md` como fuente de verdad). | **Usar** como marco rector. |
| **web-design-guidelines** | `vercel-labs/agent-skills` | 1.0M | Auditoría contra las Vercel Web Interface Guidelines (accesibilidad, interacción, tipografía, formularios) con salida `archivo:línea`. | No instalada. | **Instalar** para la auditoría final. |
| **design-taste-frontend** | `leonxlnx/taste-skill` | 944.8K | «Taste» v2: 3 dials (varianza, motion, densidad), prohibiciones explícitas de tells de LLM, auditoría en navegador real y capturas a 3 anchos. `redesign-existing-projects` (459K) está retirada y fusionada acá. | No instalada. | **Opcional, con cautela.** Repo popular (135K estrellas) pero en skills.sh figura con Gen Agent Trust Hub «Fail» y Snyk «Warn»; revisar el SKILL.md antes de instalar. Ojo: su lista de anti-patrones (p. ej. «beige+brass») choca con nuestra paleta papel/dorado; usar el método, no sus gustos. |
| **emil-design-eng** | `emilkowalski/skills` | 573.1K | Design engineering de detalle: cuándo animar y cuándo no, curvas, springs, duraciones, estados de interacción. | No instalada. | **Instalar.** Es la referencia más directa para el «feel» del juego y los modales. |
| **apple-design** | `emilkowalski/skills` | 410.2K | Interfaces fluidas e interrumpibles traducidas de las charlas de Apple (WWDC) al web. | No instalada. | Opcional (para gestos/transiciones). |
| **review-animations / improve-animations** | `emilkowalski/skills` | 405K / 372K | Revisión y mejora de animaciones existentes en un diff o app. | No instaladas. | Opcional, útil al pulir el tablero y los modales. |
| **impeccable** | `pbakaus/impeccable` | 521.7K | Craft de producción: críticas, polish, bolder/quieter, tipos, color, motion, contraste, reduced-motion; trabaja con `PRODUCT.md`/`DESIGN.md`. | No instalada. | **Recomendada para el polish final** (figura con Snyk «Warn»; revisar antes). |
| **ui-ux-pro-max** | `nextlevelbuilder/ui-ux-pro-max-skill` | 542.7K | Base de datos de estilos, paletas, fuentes y guías UX (79 estilos, 192 paletas, 74 fuentes, 119 guías) para web y mobile. | No instalada. | Referencia útil; no imprescindible. |
| **design-an-interface** | `mattpocock/skills` | 209.1K | Preguntas y decisiones de diseño de interfaz antes de construir. | No instalada. | Opcional. |
| **sleek-design-mobile-apps** | `sleekdotdesign/agent-skills` | 13 | API paga de terceros (Sleek) para renderizar pantallas. | No instalada. | **No** (requiere API key y salida a terceros). |

**Ya disponibles en este entorno (sin instalar):**

- `frontend-design` (adaptación local de la de Anthropic): marco de dirección de arte y craft.
- `frontend-design-ui-ux` v3.1.0: produce una **especificación de diseño bloqueada** (paleta, tipografía, flujos, componentes, accesibilidad) en `.ulpi/design/` y luego se delega la construcción. Ideal si queremos rediseñar con un spec aprobado.
- `unslop` (Damir Sokolovsky, CC BY 4.0): pasada de craft para eliminar tells de «vibecoded UI» (spacing, color, iconos, copy, type, layout, detalles, motion) manteniendo producto y contenido; su regla «un elemento brillante por pantalla, chrome silencioso» aplica muy bien.
- `mobile-android-design` / `material-3`: guías Material 3, poco relevantes para una PWA que no usa Material.

**Comandos de instalación (si se aprueba):**

```bash
npx skills add https://github.com/emilkowalski/skills --skill emil-design-eng -g -y
npx skills add https://github.com/vercel-labs/agent-skills --skill web-design-guidelines -g -y
npx skills add https://github.com/pbakaus/impeccable --skill impeccable -g -y
# opcional, revisar antes:
npx skills add https://github.com/Leonxlnx/taste-skill --skill design-taste-frontend -g -y
```

## 3. Diagnóstico del diseño actual

Base: capturas de la revisión visual del 30/12/2026 (móvil 360/390 y escritorio 1280) y el código de `src/styles/app.css` / `src/ui/*`.

### Fortalezas (no tocar)

- Identidad propia y memorable: «programa de estadio editorial» (papel hueso con trama, tinta, dorado, Newsreader para la cita, Archivo condensada para rótulos, Source Sans para UI). Nada de gradientes violeta, glassmorphism ni emojis decorativos.
- Jerarquía de la cita muy buena: comilla ornamental, cita en serif grande, autor, rol/época, contexto, enlace «Ver fuente».
- Panel del juego oscuro con buen contraste, chips de pistas claros, tablero legible en 11 letras, teclado con objetivos de 48 px.
- Un solo «Compartir» al final (en curso: frase; al terminar: grilla sin spoilers) y aviso de Enter con tecla iluminada desde 0.1.1.
- Vista «Fuentes» consistente con el resto y con spoilers de jugadores detrás de confirmación.

### Debilidades y oportunidades (priorizadas)

**P1 — Legibilidad del microtexto.** Hay muchas etiquetas en 0.58–0.68 rem (≈9–11 px): `hint-strip__label` 0.58, `result__facts dt` 0.58, `stat__label` 0.57, `brand__kicker` 0.64, `masthead__overline` 0.62, `folio` 0.62, `date` 0.66, `footer__fine` 0.67, `archive__verified` 0.66. En un teléfono de 360 px o para vista cansada se leen mal. Subir el piso a ≈0.72 rem (11.5–12 px) en etiquetas y ≥0.95 rem en cuerpo, ajustando el tracking para que la jerarquía se mantenga.

**P1 — Peso y arranque en frío.** El precache PWA pesa ~820 KB y hoy se importan las tres fuentes variables completas (Subsets vietnamese, cyrillic, greek, latin-ext, latin). En el Redmi el primer arranque en frío del WebView tardó bastante; recortar a **solo subset latin** (y latin-ext si algún carácter lo pide) reduce buena parte del peso de fuentes y acelera el primer render y la instalación offline. Verificar que ñ, á, é, í, ó, ú, ü, ¡, ¿, «» y ★ estén cubiertos.

**P1 — Primer uso.** Quien abre por primera vez ve la cita y el tablero, pero el reglamento está a un toque en «Cómo jugar». Propuesta: hoja «Cómo jugar» automática **una sola vez** (flag en `localStorage`, se puede cerrar con «Entendido, a jugar»), o un cartel breve sobre el tablero en la primera partida. Ya existe el patrón visual con los modales actuales.

**P2 — Ritual diario y retención.** El resultado dice «Vuelve mañana…», pero no hay una señal de progreso visible. Opciones livianas, 100 % locales: una **tira de 7 días** (racha tipo fixture) en la tarjeta de resultado o en Estadísticas, y un **contador a la medianoche de Paraguay**. Refuerza el hábito sin notificaciones ni backend.

**P2 — Motion con propósito y rendimiento del tablero.** El `tile-flip` actual dura 520 ms con delays de 70 ms por letra: en 11–12 letras la última casilla termina después de ~1,3 s. Acortar a ~380–420 ms totales (delay ~35–40 ms), mantener el shake de fila inválida y la iluminación de ENTER, y revisar el sheet de modales con una curva más seca (menos «rebote decorativo»). Todo con `prefers-reduced-motion` ya activo.

**P2 — Accesibilidad.** (a) Los modales no atrapan el foco: Tab puede salir al fondo; agregar focus trap y `inert`/`aria-hidden` al contenido de fondo. (b) Enlaces del pie con `min-height: 42px` → 44 px. (c) Revisar contraste de `--muted-2` sobre papel (texto de 11 px) y de `--cream-soft` sobre tinta. (d) En la vista Fuentes, el botón de volver y los enlaces ya son ≥40 px; unificar a 44.

**P3 — Cabecera en móvil.** Desde el arreglo de wrap, en 390 px la marca queda en una fila y la navegación en otra (correcto, sin solaparse), pero ocupa más altura. Alternativa a evaluar: en pantallas chicas dejar solo «Reglas» (o icono «?») + Estadísticas en una fila junto al sello MO. Mantener «Cómo jugar» visible como texto si se puede.

**P3 — Detalles de contenido del juego.** (a) Unificar «En Olimpia» cuando `from === to` (ya muestra un solo año en la app; revisar README/fuentes). (b) En el resultado, mostrar las fuentes como chips o línea secundaria más discreta (hoy es una lista de enlaces subrayados). (c) Evaluar una tarjeta de resultado compartible como **imagen** (canvas/SVG → PNG) además del texto; suma viralidad pero agrega peso y complejidad: dejarlo para después.

### Lo que NO conviene hacer

- IA generativa, cuentas, analítica o personalización por comportamiento (violan las restricciones del proyecto).
- 3D, glassmorphism, gradientes de moda o animaciones decorativas largas.
- Más botones de compartir o redes sociales: la decisión de un único «Compartir» al final se mantiene.
- Oscurecer toda la app: la identidad «papel» es parte del carácter; el panel oscuro del juego ya da el contraste dramático.

## 4. Dirección propuesta: «Edición impresa viva»

Mantener el ADN editorial y subir el craft en cuatro movimientos, en este orden:

1. **Tipografía y legibilidad** — escala mínima legible, ritmo vertical, cifras tabulares en contadores (`font-variant-numeric: tabular-nums`), ajuste de rótulos en móvil.
2. **El juego como cancha** — pistas más escaneables, tablero con proporciones cuidadas para 11–12 letras en 360 px, flip más rápido, ENTER listo, resultado con celebración sobria. Aplicar `emil-design-eng` + `review-animations` (si se instalan) y la mirada de `unslop`.
3. **Ritual** — primera visita guiada (una vez), tira de 7 días y contador a la próxima medianoche; resultado compartible sin spoilers (texto ya existe).
4. **Peso y accesibilidad** — fuentes solo latin, focus trap en modales, objetivos táctiles ≥44 px, contraste AA en microtexto y foco visible en todo control.

**Skills a usar en la ejecución:** `frontend-design-ui-ux` (si se quiere spec bloqueada y aprobación previa) o directamente `frontend-design` + `unslop` (si se quiere iterar sobre el código actual con capturas antes/después); `web-design-guidelines` para la auditoría de accesibilidad; `emil-design-eng` para motion e interacción; `impeccable` para el polish. `design-taste-frontend` solo si se revisa su contenido y se acepta su sesgo estético.

## 5. Próximos pasos sugeridos (para decisión del usuario)

- [ ] Aprobar (o corregir) la dirección «Edición impresa viva» y el orden de prioridades.
- [ ] Decidir si se instalan las skills recomendadas (`emil-design-eng`, `web-design-guidelines`, `impeccable`; opcional `design-taste-frontend`).
- [ ] Implementar P1 (microtexto, fuentes latin, primer uso) y P2 (focus trap, táctiles, motion, racha de 7 días) con capturas antes/después y tests.
- [ ] Revisar la nueva versión en la web (Pages) y recién entonces compilar/instalar la APK actualizada en el teléfono.

## Fuentes

- Nielsen Norman Group — *State of UX in 2026* (16/01/2026): <https://www.nngroup.com/articles/state-of-ux-2026/>
- Jakob Nielsen — *18 Predictions for 2026* (13/01/2026): <https://jakobnielsenphd.substack.com/p/2026-predictions>
- Tubik Studio — *What's Next: 7 UI Design Trends of 2026* (17/03/2026): <https://tubikstudio.com/blog/ui-design-trends-2026/>
- Design Centered Co. — *UI Design Trends for 2026* (05/05/2026): <https://designcentered.co/ui-design-trends-for-2026-whats-emerging-and-whats-evolving/>
- Figma — *Top Web Design Trends for 2026*: <https://www.figma.com/resource-library/web-design-trends/>
- Stan.vision — *UX/UI Design Trends 2026* (10/03/2026): <https://www.stan.vision/journal/ux-ui-trends-shaping-digital-products>
- skills.sh — leaderboard y fichas de skills (consultado 31/12/2026): <https://skills.sh/>, <https://skills.sh/anthropics/skills/frontend-design>, <https://skills.sh/vercel-labs/agent-skills/web-design-guidelines>, <https://skills.sh/leonxlnx/taste-skill/design-taste-frontend>, <https://skills.sh/emilkowalski/skills/emil-design-eng>, <https://skills.sh/emilkowalski/skills/apple-design>, <https://skills.sh/pbakaus/impeccable/impeccable>, <https://skills.sh/nextlevelbuilder/ui-ux-pro-max-skill/ui-ux-pro-max>
