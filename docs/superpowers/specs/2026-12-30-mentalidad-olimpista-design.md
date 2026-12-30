# Mentalidad Olimpista — Documento de diseño

- **Fecha:** 2026-12-30
- **Estado:** aprobado por el usuario el 2026-12-30 (con un cambio: botón "Compartir" al final de la pantalla)
- **Repo propuesto:** `https://github.com/miravosqueinteresante/mentalidad-olimpista` (público)
- **Web (GitHub Pages):** `https://miravosqueinteresante.github.io/mentalidad-olimpista/`
- **APK:** GitHub Releases del mismo repo — `https://github.com/miravosqueinteresante/mentalidad-olimpista/releases/latest/download/mentalidad-olimpista.apk`
- **Directorio de trabajo:** `C:\Users\pc\Desktop\Proyectos\Mentalidad Olimpista`

---

## 1. Intención y por qué

App diaria para el hincha del **Club Olimpia** de Asunción, Paraguay (el Decano, fundado el 25 de julio de 1902; tres veces campeón de la Copa Libertadores: 1979, 1990 y 2002; campeón de la Copa Intercontinental 1979).

Cada día, el olimpista abre la app (web o Android) y encuentra:

1. **La frase del día**: una frase real, verificable y atribuida de un referente del club (jugador, técnico o dirigente), con su fuente.
2. **El jugador del día**: debajo de la frase, una caja tipo Wordle para adivinar, letra por letra, el nombre de fútbol de un jugador que pasó por Olimpia.

El porqué: identidad y memoria olimpista con contenido **no inventado**, un ritual diario (un solo desafío por día, igual para todos) y un resultado fácil de compartir con otros hinchas. Sin cuentas, sin backend y sin costo.

## 2. Objetivos y criterios de éxito

- Al abrir la URL o la app se ve la frase del día (texto, autor, rol/época, contexto y enlace a la fuente) y, debajo, la caja del juego.
- La frase y el jugador del día son **los mismos para todos** y cambian a la medianoche en hora de Paraguay (`America/Asuncion`, UTC−3).
- **100 % de frases y fichas de jugadores con fuente verificable.** Nada inventado; nada sin fuente entra al repo.
- Se juega en móvil primero; la web funciona offline tras la primera carga (PWA instalable) y la APK funciona offline desde la instalación.
- El resultado se comparte como texto (grilla de emojis, sin spoilers).
- La APK se descarga desde un botón de la web y desde GitHub Releases, instala y **actualiza sobre versiones previas** (misma firma).
- Un solo repo público con código, datos y workflows: push a `main` publica la web (GitHub Actions); publicar el release `v*` (APK firmada localmente + `gh release create`) publica la APK.

## 3. No-objetivos y anti-objetivos

- No inventar, "interpretar" ni parafrasear citas. Una frase sin fuente verificable no se publica.
- Sin cuentas, login, ranking online, backend, base de datos remota, publicidad ni analytics de terceros.
- Sin Play Store ni iOS en esta versión; sin notificaciones push en el MVP.
- Sin fotos de jugadores ni escudo oficial del club (marca registrada): identidad propia, original.
- No prometer "todos los jugadores de la historia" en la v0.1.0: la base crece por lotes.
- Anti-objetivo: que el juego sea un trivia de atributos o un ahorcado; es un Wordle de letras (decisión del usuario, Opción A).

## 4. Alcance funcional (MVP, v0.1.0)

### 4.1 Pantalla única diaria

```
┌──────────────────────────────────────┐
│ MENTALIDAD OLIMPISTA      [Cómo jugar]│
│ miércoles 30 de diciembre de 2026     │
├──────────────────────────────────────┤
│ “La gloria no tiene precio.”          │  ← Frase del día (serif, grande)
│ — Osvaldo Domínguez Dibb             │
│ Dirigente · Presidente 1976–1990…     │
│ [Ver fuente]                          │
├──────────────────────────────────────┤
│ EL JUGADOR DEL DÍA                    │
│ (Delantero) (1979–1990) (Campeón…)    │  ← pistas en chips
│    ┌─┐ ┌─┐ ┌─┐ ┌─┐ ┌─┐ ┌─┐ ┌─┐ ┌─┐   │
│    │ │ │ │ │ │ │ │ │ │ │ │ │ │ │ │   │  ← N columnas × 6 filas
│    └─┘ └─┘ └─┘ └─┘ └─┘ └─┘ └─┘ └─┘   │
│    ... (hasta 6 filas)                │
│ [Pista (2)]                  0/6      │
│ [Q][W][E][R][T][Y][U][I][O][P]        │
│ [A][S][D][F][G][H][J][K][L]           │
│ [ENTER][Z][X][C][V][B][N][M][⌫]       │
├──────────────────────────────────────┤
│              [ Compartir ]            │  ← único botón de compartir, al final
│ Fuentes · Descargar APK · No oficial  │
└──────────────────────────────────────┘
```

- **Cabecera:** marca, fecha local en español, acceso a "Cómo jugar" y a "Fuentes".
- **Bloque frase:** texto de la cita, autor, rol (Jugador / Técnico / Dirigente), contexto breve (año y circunstancia, máx. ~140 caracteres), enlace "Ver fuente". Sin botón de compartir aquí.
- **Bloque juego:** título, chips de pistas, grilla, teclado, botón "Pista" y contador de intentos.
- **Al terminar:** tarjeta del jugador con nombre completo y nombre de fútbol, puesto, nacionalidad, años en el club, logros y fuente; aviso de próxima partida.
- **Compartir (al final):** un único botón "Compartir" al final de la columna, después del juego (y de la tarjeta de resultado si la partida terminó) y antes del pie. Mientras la partida está en curso comparte la frase del día con su autor; al terminarla comparte el resultado (grilla + intentos + racha), sin spoilers.
- **Vistas secundarias:** "Cómo jugar" (modal) y "Fuentes" (archivo con todas las frases y jugadores de la base, con sus enlaces; aviso de spoilers para jugadores futuros). Una sola página; navegación por hash (`#/fuentes`) o modal, sin router.

### 4.2 Reglas del juego (Wordle de letras)

- **Objetivo:** la `palabra` del jugador: su nombre de fútbol habitual, en mayúsculas, sin acentos, `Ñ→N`, sin espacios, guiones ni puntos; solo `A–Z`; **4 a 12 letras**.
- **Grilla:** N columnas (largo exacto de la palabra objetivo) × **6 filas** (6 intentos).
- **Entrada:** teclado en pantalla A–Z (26 teclas) y teclado físico en escritorio. Se acepta **cualquier secuencia de N letras** (no hay diccionario); `Enter` solo envía filas completas. `Backspace` borra. Teclas táctiles ≥ 44 px.
- **Evaluación (reglas Wordle con letras repetidas):** verde = letra correcta en la posición correcta; amarillo = letra presente en el objetivo en otra posición y con copia disponible; gris = no está o ya no quedan copias (dos pasadas: primero verdes, luego amarillos con conteo restante).
- **Teclado:** cada tecla toma el mejor estado conseguido (verde > amarillo > gris).
- **Pistas:** siempre visibles, armadas con campos existentes de la ficha: puesto, época (años en el club) y logros (títulos de su ficha, p. ej. "Campeón Libertadores 1979 y 1990"). Botón "Pista": revela **la posición de una letra** aún no revelada del objetivo, en una tira de pistas sobre la grilla; máximo **2 por partida**; no consume intentos.
- **Fin:** todas verdes (gana) o 6 intentos fallidos (pierde). Se revela el jugador.
- **Una partida por día:** el progreso del día persiste en `localStorage`; recargar o reabrir no da intentos nuevos. Al cambiar el día (hora de Paraguay) empieza una partida nueva.

### 4.3 Estadísticas y compartir

- **Estadísticas locales** (sin cuentas): partidas jugadas, % ganadas, racha actual, mejor racha, distribución de intentos (1–6).
- **Compartir** — botón único al final de la pantalla (ver 4.1); antes de terminar comparte la frase del día, y al terminar comparte el resultado (sin spoilers):

```
Mentalidad Olimpista · 30/12/2026
🟨⬜⬜⬜⬜⬜⬜⬜
⬜🟨🟩⬜⬜⬜⬜⬜
🟩🟩🟩🟩🟩🟩🟩🟩 3/6
Racha: 3 🔥
https://miravosqueinteresante.github.io/mentalidad-olimpista/
```

  En la web se usa `navigator.share` si existe; si no, portapapeles con confirmación. En la APK se usa `@capacitor/share`.
- **Modo daltónico:** interruptor en ajustes (guardado local). Las casillas agregan símbolo además del color (`✓` verde, `~` amarillo, `×` gris).

### 4.4 "Cómo jugar" y "Fuentes"

- **Cómo jugar:** reglas resumidas con un ejemplo corto; visible también la primera vez.
- **Fuentes / Archivo:** lista completa de frases publicadas (texto, autor, fuente enlazada) y de jugadores de la base (nombre, puesto, época, logros, fuente). Sirve de transparencia y prueba de verificación; marca spoilers de jugadores futuros.

### 4.5 Instalación y APK

- Web instalable como PWA: manifest, service worker (precache del shell, datos y fuentes), íconos 192/512/maskable/apple-touch.
- Botón **"Descargar APK (Android)"** en la web → `https://github.com/miravosqueinteresante/mentalidad-olimpista/releases/latest/download/mentalidad-olimpista.apk`. Incluye una línea de ayuda: "Si tu Android lo pide, habilita instalar apps desconocidas".
- APK = la misma app web empaquetada con Capacitor: WebView con todos los assets y datos dentro (juega sin internet desde la instalación). `applicationId` propuesto: `com.mentalidadolimpista.app`; nombre "Mentalidad Olimpista"; `minSdk 24`; `compileSdk`/`targetSdk` los de la plantilla estable de Capacitor.
- Versión de referencia del entorno (30/12/2026): Capacitor 9.2.1, Vite 8.4.6, Preact 11.3.0, vite-plugin-pwa 2.0.0. Las versiones exactas se fijan al implementar.

## 5. Contenido y datos

### 5.1 Frases (`data/quotes.json`)

Campos por frase:

| Campo | Tipo | Regla |
|---|---|---|
| `id` | string | slug único (p. ej. `cubilla-1979-libertadores`) |
| `text` | string | cita textual exacta (se normalizan solo comillas tipográficas); ≤ 280 caracteres; `[...]` permitido para omitir |
| `author` | objeto | `{ id, name, role: "jugador"\|"tecnico"\|"dirigente", era? }` |
| `context` | string | cuándo/dónde/circunstancia, ≤ 140 caracteres |
| `year` | entero | año de la declaración (o `null` si solo se sabe la década) |
| `source` | objeto | `{ outlet, title?, url, publishedAt? }`; `url` http/https obligatoria |
| `verifiedAt` | fecha ISO | cuándo se verificó |
| `notes` | string? | nota de verificación (versiones alternativas, por qué se acepta) |

Reglas de contenido:

- Solo citas textuales con fuente enlazada. Si circulan versiones distintas, usar la de mejor fuente (idealmente cita textual dentro de una nota de prensa, declaración oficial del club/CONMEBOL o libro) o descartar.
- Frases cortas, con atribución visible y enlace a la fuente; no se reproducen artículos.
- Cobertura inicial: referentes de las 3 Libertadores y voces históricas (Luis Cubilla, Osvaldo Domínguez Dibb, Romerito, José Luis Chilavert, Éver Almeida, Raúl Vicente Amarilla, etc.) y declaraciones recientes verificadas de jugadores, técnicos y dirigentes.
- **Meta de lanzamiento: ≥ 30 frases verificadas de ≥ 15 autores; mínimo aceptable: 20 frases de ≥ 10 autores.** Si la investigación no alcanza el mínimo, se retrasa el lanzamiento en vez de rellenar.
- Candidatas ya confirmadas en la prospección (a verificar contra la fuente antes de publicar):
  - Luis Cubilla (técnico): *"Ustedes ya son campeones locales, por eso yo vengo a ganar la Copa Libertadores"* (1979; La Nación, 17/01/2026).
  - Osvaldo Domínguez Dibb (dirigente): *"La gloria no tiene precio"* (ABC Color, CONMEBOL, El País).
  - Osvaldo Domínguez Dibb: *"Mi país no necesita dinero, necesita gloria deportiva"* (D10, 27/07/2021; CONMEBOL).
  - Osvaldo Domínguez Dibb: *"Lo más difícil fue convencer a los jugadores que podíamos llegar al objetivo de ser campeones de América"* (EFE/Iusport, 2020).

### 5.2 Jugadores (`data/players.json`)

Campos por jugador:

| Campo | Tipo | Regla |
|---|---|---|
| `id` | string | slug único (`nombre-apellido-nacimiento` si hace falta) |
| `name` | string | nombre completo |
| `knownAs` | string | nombre de fútbol habitual (como se lo conoce) |
| `wordleWord` | string \| null | palabra objetivo del juego: `^[A-Z]{4,12}$`, única en toda la base; `null` si no es elegible |
| `position` | enum | `arquero` \| `defensor` \| `mediocampista` \| `delantero` |
| `nationality` | string | país (p. ej. "Paraguay", "Argentina") |
| `from`, `to` | entero \| null | años en el club; `to: null` = seguía en el club al cierre de la investigación |
| `tags` | array | subconjunto de `libertadores-1979`, `libertadores-1990`, `libertadores-2002`, `ultimos-10`, `actual` |
| `titles` | array de string | logros con el club respaldados por fuente (p. ej. "Campeón Libertadores 1979", "Campeón Intercontinental 1979") |
| `sources` | array | uno o más `{ outlet, url }`; al menos uno |
| `verifiedAt` | fecha ISO | cuándo se verificó |
| `notes` | string? | aclaraciones (p. ej. dos etapas en el club) |

Reglas de contenido:

- **Un registro por persona**; si tuvo varias etapas, se listan en `notes` y `from`/`to` abarcan el rango.
- **`wordleWord`:** curado por el investigador — el nombre de fútbol más reconocible, una sola palabra, `A–Z`, 4–12 letras (`Romerito → ROMERITO`, `Chilavert → CHILAVERT`). Si el nombre natural choca con otro jugador, se elige una variante reconocible que quepa (p. ej. nombre + apellido sin espacios) o el jugador queda con `wordleWord: null` y fuera del pozo del juego (sigue en la base y en "Fuentes").
- **Lotes de investigación, en orden:**
  1. **Lanzamiento (Fase 1):** todos los jugadores de los planteles campeones de las 3 Libertadores (1979, 1990, 2002). Meta: planteles completos según la mejor fuente; mínimo de lanzamiento: 55 jugadores, con al menos un jugador por cada una de las tres copas.
  2. **Fase 2:** jugadores del primer equipo en las temporadas 2016–2026 (al menos un partido oficial o presencia en plantel oficial de temporada con fuente) y **plantel actual 2026** con refuerzos confirmados. Meta orientativa: ≥ 150 jugadores adicionales.
  3. **Fase 3:** ampliación histórica continua (más décadas y planteles), siempre con fuente.
- El **pozo Wordle** se deriva de la base: jugadores con `wordleWord` válido y único, en el orden en que aparecen en `data/players.json`. Mínimo de lanzamiento: 40 palabras elegibles y al menos 4 largos distintos.

### 5.3 Programa diario (selección determinista, sin servidor)

- **Día local de Paraguay:** se obtiene la fecha calendario en `America/Asuncion` con `Intl.DateTimeFormat` y se calcula `dayIndex = floor((fechaLocal − EPOCH_DATE) / 1 día)`. `EPOCH_DATE` es una constante (propuesta: `2027-01-01`, ajustable al momento del lanzamiento). Ambos índices usan el mismo `dayIndex`.
- **Selección estable `pickDaily(pool, dayIndex, dayKey)` (corrección de la regla):**
  1. Si alguna entrada tiene `releaseDay === dayIndex`, esa entra en circulación en su día exacto.
  2. Si no, se elige determinísticamente entre las entradas ya elegibles (`releaseDay ≤ dayIndex`, o `releaseDay` ausente) usando un hash de `dayKey` (`dayKey` distinto para frase y jugador, p. ej. `dayIndex + 0x9e3779b9`), de modo que agregar contenido con `releaseDay` futuro nunca cambia un día pasado ni el actual.
  3. Antes del epoch (día negativo) se usa el ciclo simple `pool[mod(dayIndex, pool.length)]`.
- **Campo opcional `releaseDay`:** en el lote de lanzamiento se omite (las entradas se sirven en orden en los días 0..N−1). Para agregar contenido después del lanzamiento hay que fijar `releaseDay` en un día futuro (`≥ índice` y `> día actual`); el validador lo exige. La frase y el jugador usan índices distintos dentro de sus archivos (el índice del pool de jugadores se calcula sobre las entradas elegibles, `wordleWord` válido).
- **Regla de estabilidad (append-only):** las frases y los jugadores se agregan **solo al final** de sus archivos; nunca se reordena ni se inserta en el medio. Editar el texto de una entrada existente (corrección) está permitido; eliminarla requiere reemplazo en la misma posición. Con esta regla, agregar contenido nunca cambia el ítem de un día pasado. Un test y el validador de contenido protegen la regla (los tests fijan los índices de una ventana de fechas).
- **Transición de día:** al volver a foco la app o con un temporizador, si la fecha local cambió, se carga la partida nueva.
- **Anti-trampa:** no hay verificación del reloj del dispositivo (no hay backend); cambiar la hora solo adelanta la partida en ese dispositivo. Es un no-objetivo aceptado.
- **Actualización de contenido sin nueva APK:** el build genera `content.json` (frases + jugadores + `version` + `epochDate`) y lo publica en Pages. La web lo lleva compilado (y el service worker actualiza el shell al recargar). La APK, al iniciar y si hay red, hace `fetch` de `https://miravosqueinteresante.github.io/mentalidad-olimpista/content.json` (Pages responde `Access-Control-Allow-Origin: *`, verificado), valida la forma, lo guarda en `localStorage` y lo usa; si falla la red o la validación, usa la última copia válida o el contenido incluido en la APK. El refresco se aplica en el siguiente inicio, nunca a mitad de una partida. Con pools append-only, el ítem de hoy no cambia cuando sólo se agrega contenido al final.

### 5.4 Pipeline de contenido

- Autoría: investigación en fuentes web → edición de `data/quotes.json` / `data/players.json` (cada entrada con fuente y `verifiedAt`) → `npm run validate:content` → tests → build. Sin CMS en el MVP.
- **Validador (`scripts/validate-content.*`, gate de CI):** esquema y tipos; `id` único; textos no vacíos y dentro de límite; `source.url`/`sources[].url` http/https; enums válidos; `wordleWord` con regex `^[A-Z]{4,12}$` y sin duplicados; `from ≤ to`; al menos un `tag` y una fuente por jugador; mínimos de cobertura (frases, autores, jugadores por Libertadores, pozo); sin frases duplicadas.
- Las fuentes quedan visibles en la app (tarjeta y vista "Fuentes").
- **Responsabilidad:** el asistente investiga, redacta y carga frases y fichas (con fuente y `verifiedAt`). El usuario tiene la última palabra: revisa la vista "Fuentes" y los datos antes de cada release, y puede retirar o corregir cualquier entrada. El validador bloquea cualquier entrada sin fuente.

## 6. Arquitectura técnica

### 6.1 Stack

- **Web:** Vite + Preact + TypeScript; CSS propio con design tokens (sin framework de UI); `vite-plugin-pwa` (Workbox) para service worker y manifest; CSP en `index.html` (`default-src 'self'`, sin terceros; en build nativo se agrega el origen de Pages a `connect-src`); fuentes self-hosted vía `@fontsource` (offline); Vitest + Testing Library + jsdom; Playwright para E2E. Node 24. La misma base que el repo hermano `modo-alerta` (PWA en Pages + APK en Releases + CSP + íconos generados).
- **Android:** Capacitor (plantilla propia en `android/`); plugin `@capacitor/share` y, si hace falta, `@capacitor/app` (botón atrás). Sin código nativo propio salvo configuración.
- **Datos:** JSON versionado en `data/`; sin API.

### 6.2 Módulos de la app

- `content/`: tipos, carga del contenido (incluido + remoto cacheado), validación liviana en runtime, `dayIndex` y selección del día.
- `game/`: lógica pura del Wordle — normalizar, evaluar intento (verde/amarillo/gris con repetidas), estado de teclado, pistas; sin DOM.
- `storage/`: persistencia versionada en `localStorage` (`mo.v1.progress`, `mo.v1.stats`, `mo.v1.settings`, `mo.v1.content`): progreso del día, estadísticas/racha, ajustes (daltónico) y caché de contenido.
- `share/`: armado del texto de resultado y de la cita; integración con Web Share / portapapeles / plugin nativo.
- `ui/`: pantalla diaria, tarjeta de frase, grilla, teclado, modal "Cómo jugar", vista "Fuentes", avisos accesibles (`aria-live`).
- `platform/`: detección web/APK (para compartir y para la URL de `content.json`).

### 6.3 Estructura del repo

```text
mentalidad-olimpista/
  index.html
  package.json  vite.config.ts  tsconfig.json  playwright.config.ts
  public/            # íconos PWA, etc. (lo que deba servirse tal cual)
  src/
    main.tsx  app.tsx
    content/  game/  storage/  share/  ui/  platform/
    styles/ (tokens.css, app.css)
  data/
    quotes.json  players.json
  scripts/
    validate-content.mjs  generate-icons.*  (generador de content.json si aplica)
  android/           # proyecto Capacitor (gradle, app, etc.)
  docs/
    superpowers/specs/…  (este documento)
    superpowers/plans/…  (plan de implementación)
    content/             (notas y fuentes de investigación, si se necesitan)
  .github/workflows/
    ci.yml  deploy-pages.yml
  README.md
```

### 6.4 Flujos de datos y estados

- **Arranque:** cargar contenido (incluido → intentar refresco remoto en APK), calcular fecha local de Paraguay, derivar `dayIndex`, seleccionar frase y jugador, leer progreso del día; si el progreso guardado es de otro día, iniciar partida nueva.
- **Jugada:** teclas → fila actual → evaluar → actualizar colores y teclado → guardar en `localStorage`. Si gana/pierde: actualizar estadísticas/racha una sola vez y mostrar tarjeta + compartir.
- **Rachas:** si el último día completado (ganado o perdido) fue el día anterior, la racha continúa; si hubo un hueco, la racha actual se reinicia al completar el próximo día (máx. histórico se conserva). Perder corta la racha actual.
- **Offline:** la web precachea shell + datos (funciona tras la primera visita); la APK trae todo embebido y el refresco remoto es best-effort.

### 6.5 Build y despliegue

- **Scripts npm:** `dev`, `build:web` (base `/mentalidad-olimpista/`), `build:native` (base compatible con Capacitor), `typecheck`, `validate:content`, `test`, `test:e2e`, `icons`, `android:release`.
- **CI (`ci.yml`, PR y push a main):** Node 24 → `npm ci` → `typecheck` → `validate:content` → `test` → `build:web` → Playwright (Chromium, viewport móvil) contra el build. Solo lectura; no firma nada.
- **Pages (`deploy-pages.yml`, push a main y manual):** build web → `actions/configure-pages` → `actions/upload-pages-artifact` → `actions/deploy-pages` (patrón del repo `Datos Publicos`), con `permissions: pages: write, id-token: write` y grupo de concurrencia `pages`.
- **APK (build y publicación local, patrón del repo `modo-alerta`):** `npm run android:release` = build nativo → `npx cap sync android` → `./gradlew assembleRelease` firmado con `keystore.properties` local (ignorado por Git) → `android/app/build/outputs/apk/release/app-release.apk`. Luego se publica con `gh release create vX.Y.Z` adjuntando `mentalidad-olimpista.apk` (nombre constante, para el enlace `releases/latest/download/mentalidad-olimpista.apk`) y una copia versionada `mentalidad-olimpista-vX.Y.Z.apk`; el tag coincide con la versión de `package.json`. El binario no se commitea. No hay workflow de release con secretos en el MVP (si más adelante se quiere compilar en CI, se agregan los secretos correspondientes).
- **Firma Android:** keystore nuevo y propio de la app (RSA 2048, validez ≥ 25 años) en `%USERPROFILE%\.mentalidad-olimpista\release.keystore`, fuera del repo; `keystore.properties` en la raíz del repo (con `storeFile`, `storePassword`, `keyAlias`, `keyPassword`) queda en `.gitignore`, igual que `*.keystore`, `*.jks` y `*.env`. El respaldo del keystore y las contraseñas queda a cargo del usuario en un lugar seguro (perderlos impide actualizar la app con la misma firma). No se reutiliza el keystore de `modo-alerta` salvo pedido expreso.
- **Versión:** SemVer en `package.json`; `versionCode` incremental en Gradle; primer release `v0.1.0`.
- **Entorno local:** Node 24.14, JDK Temurin 21 (`javac`, `keytool`), Android SDK en `C:\Users\pc\scoop\apps\android-clt\current` (platforms 36 y 37.1, build-tools 36.0.0, `adb`) y `gh` 2.94. La build local de la APK es la vía de publicación.
- **Repo y cuentas:** el `gh` autenticado es `miravosqueinteresante` (scopes `repo`, `workflow`); el repo hermano `modo-alerta` ya usa el patrón Pages + Releases. Repo nuevo `miravosqueinteresante/mentalidad-olimpista`, público (Pages gratis lo exige); alternativa existente: cuenta `garraguarani`, dueña de `garraguarani.github.io`.
- **Autorización:** crear el repo, activar Pages y publicar el release `v0.1.0` requiere el visto bueno del usuario al aprobar este documento.

## 7. Identidad visual y UX (propuesta del asistente, sujeta a ajuste)

- **Dirección:** "programa de estadio editorial". Paleta: blanco hueso / negro (franjas sutiles de fondo, guiño franjeado) con **dorado** para la gloria (aciertos, trofeos, detalles). Sin escudo oficial, sin fotos, sin apariencia de app genérica.
- **Tipografía:** display condensada y de carácter para el marcador y títulos; serif editorial para la frase; sans legible para la UI y el teclado. Todas open-source y self-hosted para funcionar offline.
- **Layout:** móvil primero, una columna, ancho máx. ~520 px centrado en escritorio; cabecera compacta; tarjeta de frase; tarjeta de juego con grilla centrada y teclado fijo abajo (sin tapar la grilla); footer con "Fuentes", "Descargar APK" y "App de hinchas, no oficial".
- **Movimiento:** sobrio — flip de casillas, shake en envío inválido, reveal de la tarjeta; respeta `prefers-reduced-motion`.
- **Accesibilidad:** foco visible, operación completa por teclado, `aria-live` para resultados y errores, contraste alto, objetivos táctiles ≥ 44 px, modo daltónico con símbolos.
- **Tono de textos:** español de Paraguay, cercano y de hincha, sin exagerar; reglas claras.

## 8. Privacidad, legal y confianza

- Sin cuentas, sin cookies, sin analytics ni terceros; todo el progreso vive en el dispositivo. La única petición de red opcional es `content.json` a Pages desde la APK.
- Frases: citas breves con atribución y enlace a la fuente; sin reproducir artículos; se retira cualquier cita a pedido de su autor o derecho-habiente.
- Identidad propia sin escudo ni marcas oficiales; se aclara en la app y en el README: "App de hinchas, no oficial, sin afiliación con el Club Olimpia".
- Datos de jugadores con fuente y fecha de verificación; derecho de corrección documentado en el README.

## 9. Estrategia de investigación de contenido

- **Fase A (lanzamiento):** frases verificadas (mín. 20, meta 30) y jugadores campeones de las 3 Libertadores (meta: planteles completos; mínimo 55).
- **Fase B:** temporadas 2016–2026 y plantel actual 2026 (meta orientativa ≥ 150 jugadores).
- **Fase C:** ampliación histórica continua (más frases y más jugadores), solo agregando al final.
- **Fuentes típicas:** prensa paraguaya (ABC Color, La Nación, Última Hora/D10, HOY, La Tribuna, Versus), CONMEBOL, FIFA, sitio oficial del club, RSSSF y Wikipedia (para planteles, contrastando), libros y homenajes.
- **Verificación:** cada entrada lleva `source(s)` + `verifiedAt`; si hay versiones discrepantes de una cita, se usa la de mejor fuente o se descarta; las dudas quedan en `notes`.

## 10. Pruebas y verificación

- **Unitarias (Vitest):** evaluación Wordle (aciertos, repetidas, casos límite), normalización (`Ñ`, acentos, espacios), teclado; `dayIndex` y cambio de día en `America/Asuncion` con fechas de ejemplo; selección diaria estable y append-only; progreso/estadísticas/rachas (mismo día, día siguiente, hueco, derrota); formato de compartir; validador de contenido con fixtures inválidos.
- **Componente (Testing Library):** teclear/borrar/enviar; no enviar fila incompleta; bloqueo tras 6 intentos; resultado accesible; "Cómo jugar"; "Fuentes".
- **E2E (Playwright sobre build de producción):** partida ganada y perdida completas; recarga conserva estado; enlace "Descargar APK" apunta al release; navegación a "Fuentes".
- **Contenido:** `npm run validate:content` en CI; 100 % con fuente.
- **Verificación manual de entrega (dispositivo real):** hay un Android conectado por `adb` (Redmi 2312CRNCCL, Android 16) que se usa para instalar la APK del Release con `adb install -r`, jugar en modo avión y actualizar desde la versión anterior conservando datos; en la web, abrir la URL de Pages en móvil y escritorio e instalar la PWA. La verificación la hace el asistente en ese dispositivo; el usuario puede repetirla en su propio teléfono.
- **Definición de terminado v0.1.0:** web publicada y usable; APK firmada, descargable e instalable; offline verificado en ambas; validación y tests en verde; README con runbook (agregar contenido, publicar web, publicar APK, firma).

## 11. Enfoques considerados y decisiones

- **Mecánica del juego:** (A, **elegida por el usuario**) Wordle de letras sobre el nombre de fútbol con largo variable; (B) adivinar jugadores reales con pistas cruzadas de atributos; (C) ahorcado de letras. A es fiel a Wordle, simple, compartible y tolera nombres de distinto largo.
- **Técnico:** (A, **elegida**) PWA + Capacitor con una sola base de código; (B) PWA + app nativa Kotlin/Compose (doble implementación); (C) Flutter para web y Android (build web más pesado y peor encaje con Pages). Dentro de A se evaluó TWA frente a Capacitor; Capacitor garantiza offline y no depende de Chrome.
- **Contenido:** JSON versionado en el repo (elegido) frente a CMS/backend: sin costo, auditable, offline-friendly, con Pull Request como control de calidad.
- **Selección diaria:** índice determinista `pickDaily estable (releaseDay, dayKey)` con pools append-only y refresco remoto de `content.json` en la APK, en lugar de un backend o de un calendario explícito.

## 12. Lo que queda a criterio del constructor

- Estructura fina de archivos y componentes, nombres internos, utilidades de test, redacción final de textos de UI y del README.
- Versiones exactas de dependencias (dentro de las estables compatibles) y configuración precisa de Capacitor/Gradle.
- Detalles de CSS, tipografías concretas y animaciones dentro de la dirección visual.
- Detalle del generador de íconos y del formato exacto de `content.json`.
- Cantidad final de jugadores por plantel según lo que las fuentes permitan verificar.

## 13. Riesgos y mitigaciones

| Riesgo | Mitigación |
|---|---|
| Frases difíciles de verificar | Mínimo estricto de fuentes; publicar solo lo verificado; empezar por las candidatas ya confirmadas; retrasar antes que rellenar |
| Planteles de 2016–2026 incompletos o discrepantes | Documentar fuente por ficha; aceptar "plantel oficial de temporada" como criterio; no inventar |
| Nombres repetidos o ambiguos en Wordle | `wordleWord` curado y único; el jugador ambiguo queda fuera del pozo pero sí en la base |
| Pérdida de la firma de la APK | Respaldo seguro del keystore; secretos fuera del repo |
| Dependencia de GitHub (Pages/Releases) | Aceptada: gratis, sin servidor que mantener |
| Derechos de marca y de autor | Identidad propia sin escudo ni fotos; citas breves con atribución; aviso de no oficial; retiro a pedido |
| Zona horaria / cambio de hora | `America/Asuncion` vía `Intl`; tests con fechas de ejemplo |
| Contenido remoto cambia el ítem del día | Pools append-only; el refresco remoto se aplica al siguiente inicio y solo si valida |

## 14. Aprobación pendiente

Este documento requiere la aprobación del usuario antes de implementar. Decisiones y confirmaciones que conviene revisar al aprobar:

1. **Repo y publicación:** `miravosqueinteresante/mentalidad-olimpista` (público), web en `https://miravosqueinteresante.github.io/mentalidad-olimpista/`. Al aprobar, el usuario confirma que el asistente puede crear el repo, activar Pages, hacer push a `main` y publicar el release `v0.1.0`.
2. **Contenido:** lo investiga, verifica y carga el asistente (frases y fichas con fuente y `verifiedAt`); el usuario revisa la vista "Fuentes" y los datos antes del release. Metas de lanzamiento: ≥ 30 frases (mín. 20) y ≥ 55 jugadores de las 3 Libertadores (meta: planteles completos); Fase 2 (2016–2026 + actual) como siguiente hito.
3. **Firma y APK:** keystore nuevo en `%USERPROFILE%\.mentalidad-olimpista\` (fuera del repo), APK firmada localmente y publicada con `gh` en GitHub Releases; el respaldo del keystore y contraseñas lo guarda el usuario. Si el usuario prefiere otro esquema (p. ej. reutilizar el keystore de `modo-alerta` o firmar en Actions), lo indica.
4. **Verificación:** en el dispositivo Android conectado (Redmi 2312CRNCCL, Android 16) la hace el asistente; el usuario puede repetirla en su teléfono.
5. **Identidad visual:** "programa de estadio editorial" (blanco/negro + dorado, sin escudo oficial, tipografías open-source self-hosted).
6. **Refresco remoto de `content.json`** desde la APK para agregar contenido sin nueva APK (con fallback offline).
7. **Vista "Fuentes"** (archivo con enlaces) incluida desde el MVP.

Después de la aprobación se escribe el plan de implementación y recién entonces se toca código.
