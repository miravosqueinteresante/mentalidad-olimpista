# Mentalidad Olimpista v0.1.0 — Plan de implementación

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Publicar la v0.1.0 de Mentalidad Olimpista: una app diaria (frase verificada + Wordle de nombres de jugadores de Olimpia) como PWA en GitHub Pages y como APK Android firmada en GitHub Releases.

**Architecture:** Una sola base Vite + Preact + TypeScript con lógica pura (Wordle, selección diaria determinista por fecha de Paraguay, sesión, estadísticas locales) y datos JSON versionados en `data/`. El build web se publica en Pages y el mismo código se empaqueta con Capacitor en la APK; la APK refresca `content.json` desde Pages con caché y fallback al contenido incluido. CI valida y publica la web; la APK se firma localmente y se adjunta a un GitHub Release.

**Tech Stack:** Node 24, Vite 8, Preact 11, TypeScript, vite-plugin-pwa 2 (Workbox), Vitest + Testing Library + jsdom, Playwright, Capacitor 9 + `@capacitor/share`, Android SDK 36/37 + JDK 21, GitHub Actions (Pages) + GitHub Releases, `gh` CLI.

**Spec:** `docs/superpowers/specs/2026-12-30-mentalidad-olimpista-design.md`

## Global Constraints

- Repo: `miravosqueinteresante/mentalidad-olimpista` (público). Web: `https://miravosqueinteresante.github.io/mentalidad-olimpista/`. APK: `https://github.com/miravosqueinteresante/mentalidad-olimpista/releases/latest/download/mentalidad-olimpista.apk`.
- App Android: `applicationId` `com.mentalidadolimpista.app`, nombre "Mentalidad Olimpista", `minSdk 24`, `compileSdk`/`targetSdk` de la plantilla estable de Capacitor.
- Sin backend, sin cuentas, sin cookies, sin analytics, sin pedidos a terceros en runtime. Progreso solo en `localStorage` con claves `mo.v1.progress`, `mo.v1.stats`, `mo.v1.settings`, `mo.v1.content`.
- Día local de Paraguay (`America/Asuncion`, UTC−3) vía `Intl.DateTimeFormat`; `EPOCH_DATE = '2027-01-01'`; `dayIndex = floor((fechaLocal − EPOCH_DATE)/1 día)`.
- Selección diaria estable: `pickDaily` con `releaseDay` opcional y clave de día separada para frase y jugador (append-only).
- 100 % de frases y fichas con fuente `http(s)` verificable y `verifiedAt`. Nada inventado. Prohibido rellenar para llegar a los mínimos.
- Mínimos de lanzamiento: ≥ 20 frases verificadas de ≥ 10 autores (meta 30/15) y ≥ 55 jugadores de los planteles campeones de 1979, 1990 y 2002 (al menos uno por copa), ≥ 40 palabras elegibles y ≥ 4 largos distintos.
- `wordleWord`: `^[A-Z]{4,12}$`, único, sin Ñ ni acentos; el nombre natural se muestra con tildes/Ñ en la revelación.
- Un único botón "Compartir" al final de la pantalla (cambio pedido por el usuario): en curso comparte la frase del día; al terminar comparte la grilla del resultado sin spoilers.
- Identidad propia sin escudo oficial ni fotos: "programa de estadio editorial" (blanco hueso/negro + dorado), fuentes open-source self-hosted.
- Keystore nuevo en `C:\Users\pc\.mentalidad-olimpista\release.keystore` (fuera del repo); `keystore.properties` y `*.keystore` en `.gitignore`. APK firmada localmente y publicada con `gh release create`.
- Verificación manual de la APK en el dispositivo conectado por adb (Redmi 2312CRNCCL, Android 16).

## Estructura de archivos objetivo

```text
mentalidad-olimpista/
  index.html  package.json  vite.config.ts  tsconfig.json  playwright.config.ts
  .gitignore  .github/workflows/ci.yml  .github/workflows/deploy-pages.yml
  public/ (iconos PWA generados, favicon)
  src/
    main.tsx  app.tsx  vite-env.d.ts
    content/  types.ts  content.ts  daily.ts  validate.ts
    game/     wordle.ts  hints.ts  normalize.ts
    storage/  storage.ts  stats.ts
    share/    share.ts
    platform/ platform.ts
    ui/       App.tsx  QuoteCard.tsx  GameBoard.tsx  Keyboard.tsx  ResultCard.tsx
              HowToPlay.tsx  SourcesView.tsx  Reveal.tsx
    styles/   tokens.css  app.css
    test/setup.ts
  data/       quotes.json  players.json
  scripts/    validate-content.mjs  generate-icons.mjs  generate-content.mjs
  e2e/        app.spec.ts
  android/    (proyecto Capacitor)
  docs/       superpowers/specs/…  superpowers/plans/…  content/…
  README.md
```

---

### Task 1: Andamiaje del repo y toolchain

**Files:** `package.json`, `vite.config.ts`, `tsconfig.json`, `.gitignore`, `index.html`, `src/main.tsx`, `src/app.tsx`, `scripts/validate-content.mjs` (stub), `src/test/setup.ts`.

- [ ] `git init` en la carpeta del proyecto; rama `main`; `.gitignore` con `node_modules`, `dist`, `dev-dist`, `android/.gradle`, `android/app/build`, `android/build`, `android/local.properties`, `keystore.properties`, `*.keystore`, `*.jks`, `*.env`, `test-results`, `playwright-report`.
- [ ] `package.json` con `type: module`, versión `0.1.0`, scripts: `dev`, `build:web` (`vite build`), `build:native` (`vite build --mode native`), `preview`, `typecheck` (`tsc --noEmit`), `validate:content` (`node scripts/validate-content.mjs`), `test` (`vitest run`), `test:watch`, `test:e2e`, `icons`, `android:release`, `android:sync`.
- [ ] Dependencias: `preact`, `@fontsource-variable/archivo` (o equivalente condensada), `@fontsource-variable/newsreader` (serif editorial), `@fontsource-variable/inter` o `@fontsource-variable/source-sans-3`; dev: `vite`, `@preact/preset-vite`, `typescript`, `vite-plugin-pwa`, `workbox-window`, `vitest`, `jsdom`, `@testing-library/preact`, `@testing-library/jest-dom`, `@playwright/test`, `@capacitor/core`, `@capacitor/cli`, `@capacitor/android`, `@capacitor/share`, `@capacitor/app`. Versiones estables vigentes al instalar (referencia 30/12/2026: Vite 8.4.6, Preact 11.3.0, vite-plugin-pwa 2.0.0, Capacitor 9.2.1); fijar lockfile.
- [ ] `vite.config.ts`: `base` = `/mentalidad-olimpista/` en build web, `./` en modo native; plugin Preact; VitePWA (registerType `autoUpdate`, manifest con name/short_name/theme/background/display standalone/start_url/scope e íconos 192, 512, maskable, apple-touch); inyectar CSP por transformación de `index.html` (web: `default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; manifest-src 'self'; base-uri 'none'; object-src 'none'`; native: `connect-src 'self' https://miravosqueinteresante.github.io` y `default-src 'self'`). `define` con `__APP_VERSION__` y `__CONTENT_BASE__`.
- [ ] `index.html` con `lang="es-PY"`, meta viewport `viewport-fit=cover`, theme-color, título "Mentalidad Olimpista", descripción, sin scripts inline.
- [ ] `src/vite-env.d.ts` declara `__APP_VERSION__`, `__CONTENT_BASE__`, `__IS_NATIVE__`.
- [ ] **Verificación:** `npm run dev` levanta; `npm run typecheck` pasa. Commit `chore: andamiaje del proyecto`.

### Task 2: Motor Wordle puro (TDD)

**Files:** `src/game/normalize.ts`, `src/game/wordle.ts`, `src/game/wordle.test.ts`.

- [ ] `normalizeWord(input: string): string` — trim, NFD, quita diacríticos, `Ñ→N` (vía NFD ya queda N), mayúsculas, deja solo `A–Z`.
- [ ] `isValidWord(word)` → `/^[A-Z]{4,12}$/`.
- [ ] `evaluateGuess(guess: string, target: string): LetterState[]` con `type LetterState = 'correct' | 'present' | 'absent'`: dos pasadas; verdes primero y descuento de copias; luego amarillos si quedan copias del objetivo; resto grises. Asume mismo largo.
- [ ] `bestKeyStates(guesses: string[], results: LetterState[][]): Record<string, LetterState>` con prioridad `correct > present > absent`; sin letras no usadas.
- [ ] Tests: acierto exacto todo verde; letra ausente gris; letra presente mal ubicada amarilla; repetidas (objetivo `ROMERITO`, intento `RORORORO` etc.); `ÑANDUTI→NANDUTI`, tildes, espacios, minúsculas; teclado conserva el mejor estado; `isValidWord` rechaza 3 y 13 letras, números, Ñ.
- [ ] **Verificación:** `npm test -- src/game`. Commit `feat: motor wordle puro`.

### Task 3: Contenido, día local y selección diaria (TDD)

**Files:** `src/content/types.ts`, `src/content/daily.ts`, `src/content/content.ts`, `src/content/daily.test.ts`, `src/content/content.test.ts`.

- [ ] Tipos `QuoteSource`, `Quote`, `QuoteAuthor`, `Player`, `PlayerSource`, `ContentBundle` (`{ version: string; epochDate: string; quotes: Quote[]; players: Player[] }`).
- [ ] `EPOCH_DATE = '2027-01-01'`, `TIME_ZONE = 'America/Asuncion'`.
- [ ] `paraguayDateString(now: Date, timeZone = TIME_ZONE): string` → `YYYY-MM-DD` con `Intl.DateTimeFormat('en-CA', { timeZone, year:'numeric', month:'2-digit', day:'2-digit' })`.
- [ ] `dayIndexForDate(dateStr: string, epochDate = EPOCH_DATE): number` → días calendario exactos (usar `Date.UTC` de los componentes); `mod(n, m)` siempre no negativo.
- [ ] `pickDaily<T>(pool: T[], dayIndex: number): T`.
- [ ] `getWordlePool(players)` → jugadores con `wordleWord` válido no nulo, en orden del archivo.
- [ ] `selectDaily(content, now)` → `{ dayIndex, dateLabel, quote, player }`; `dateLabel` en español (`Intl.DateTimeFormat('es-PY', { timeZone, weekday:'long', day:'numeric', month:'long', year:'numeric' })`).
- [ ] `validateBundleShape(raw: unknown)` liviano para contenido remoto (versión, epochDate, arrays, campos mínimos de frases/jugadores, wordleWord regex) que rechaza entradas inválidas.
- [ ] Tests: 1/1/2027 = día 0; 31/12/2026 = −1; 1/3/2027 = 59; cambio de día a medianoche de Asunción (01:00 UTC del día siguiente todavía es el día anterior en Paraguay); selección estable; pool ignora `wordleWord: null`; append-only: agregar al final no cambia ítems de días pasados; shape inválido rechazado.
- [ ] **Verificación:** `npm test -- src/content`. Commit `feat: selección diaria determinista`.

### Task 4: Progreso, estadísticas y ajustes (TDD)

**Files:** `src/storage/storage.ts`, `src/storage/stats.ts`, `src/storage/storage.test.ts`.

- [ ] `storage.ts`: wrapper seguro de `localStorage` con prefijo `mo.v1.` y JSON, tolerante a modo privado/cuota (try/catch, fallback en memoria); `loadJSON(key, fallback)`, `saveJSON(key, value)`.
- [ ] Estado del día (`Progress`): `{ date: string; guesses: string[]; results: LetterState[][]; hints: number[]; status: 'playing' | 'won' | 'lost' }`. `hints` = índices de letras revelados (máx. 2). `loadProgress(date)` devuelve progreso solo si `date` coincide; si no, `null`.
- [ ] `Stats`: `{ played: number; won: number; currentStreak: number; maxStreak: number; lastCompletedDate: string | null; distribution: [n1..n6] }`.
- [ ] `recordResult(date, won, attempts)` idempotente por fecha (guarda `lastRecordedDate` interna; nunca cuenta dos veces el mismo día); racha: si `lastCompletedDate` es el día calendario anterior → `currentStreak + 1`; si es hoy → no cambia; si hay hueco o es la primera → 1; derrota → `currentStreak = 0`; `maxStreak = max(...)`; `played++`; `won += won?1:0`; `distribution[attempts-1]++` si ganó.
- [ ] `Settings`: `{ colorblind: boolean }`; `loadSettings` / `saveSettings`.
- [ ] Tests: día nuevo reinicia progreso; recarga mismo día conserva; ganar/perder actualizan stats una sola vez; racha continúa con día anterior, se corta con hueco, se corta al perder; `maxStreak` persiste; distribución por intentos; colorblind persiste; JSON corrupto cae a fallback.
- [ ] **Verificación:** `npm test -- src/storage`. Commit `feat: persistencia de progreso y estadísticas`.

### Task 5: Compartir y plataforma

**Files:** `src/share/share.ts`, `src/share/share.test.ts`, `src/platform/platform.ts`.

- [ ] `buildResultShare({ dateLabel, results, status, attempts, currentStreak, url })` → texto con cabecera `Mentalidad Olimpista · DD/MM/AAAA`, una fila de emojis por intento (`🟩🟨⬜`; en modo daltónico `🟩`/`🟨`/`⬛` con sufijo numérico o símbolos `✓ ~ ×` — usar `🟩✓` no: emoji + símbolo legible; para daltónico usar `🟩✓`, `🟨~`, `⬜×`), línea `N/6` si ganó o `X/6` si perdió, `Racha: N 🔥` si > 0, y URL. Sin revelar letras del objetivo.
- [ ] `buildQuoteShare({ quote, author, url })` → `“texto”\n— Autor (rol)\nMentalidad Olimpista · URL`.
- [ ] `dateLabelShort(isoDate)` → `DD/MM/AAAA`.
- [ ] `platform.ts`: `isNativePlatform()` (`Capacitor.isNativePlatform()`), `shareText(title, text)`: en nativo `Share.share({ title, text, dialogTitle: 'Compartir' })`; en web `navigator.share` si existe, si no `navigator.clipboard.writeText` con fallback a `execCommand('copy')`; devuelve `'shared' | 'copied' | 'cancelled' | 'failed'` (cancelar AbortError no es error).
- [ ] Tests de `share.ts`: ganada incluye intentos y racha; perdida `X/6`; no aparece ninguna letra de la palabra; daltónico usa símbolos; cita incluye autor y URL.
- [ ] **Verificación:** `npm test -- src/share`. Commit `feat: compartir resultados y citas`.

### Task 6: Investigación y carga de contenido (en paralelo con Tasks 3–5)

**Files:** `data/quotes.json`, `data/players.json`, `scripts/validate-content.mjs`, `scripts/validate-content.test.mjs`, `docs/content/*.md`.

- [ ] Investigar con fuentes reales (prensa paraguaya e internacional, CONMEBOL, FIFA, sitio oficial, RSSSF, Wikipedia contrastada): frases textuales de referentes y planteles campeones 1979, 1990 y 2002.
- [ ] Cada cita: `id`, `text` (textual, ≤ 280), `author {id,name,role,era}`, `context` (≤ 140), `year`, `source {outlet,title,url,publishedAt}`, `verifiedAt`, `notes?`. Verificar que la URL abra y contenga la cita; versiones discrepantes se descartan o se documentan en `notes`.
- [ ] Cada jugador: `id`, `name`, `knownAs`, `wordleWord` (curado, único, `^[A-Z]{4,12}$` o `null`), `position`, `nationality`, `from`, `to`, `tags` (`libertadores-1979|1990|2002|ultimos-10|actual`), `titles[]`, `sources[]` (≥1 URL), `verifiedAt`, `notes?`.
- [ ] Validador Node ESM (`npm run validate:content`) con las reglas de la spec: esquema/tipos, ids únicos, largos, URLs http(s), enums, regex y unicidad de `wordleWord`, `from ≤ to`, tags no vacíos, ≥1 fuente por jugador, sin citas duplicadas, mínimos (≥20 frases y ≥10 autores; ≥40 palabras; ≥4 largos; ≥1 jugador por copa; ≥55 jugadores). Exit code 1 con lista de errores. Tests con fixtures inválidos.
- [ ] **Verificación:** `npm run validate:content` en verde. Commit `feat: base de contenido verificada y validador`.

### Task 7: Interfaz diaria (Preact) con identidad propia

**Files:** `src/app.tsx`, `src/ui/*.tsx`, `src/styles/tokens.css`, `src/styles/app.css`, tests de componentes `src/ui/*.test.tsx`.

- [ ] `tokens.css`: paleta hueso `#f4efe4`, tinta `#141310`, dorado `#b98a1e`/`#e8bf5a`, verde `#2f7d4f`, amarillo `#c99a16`, gris `#d9d4c8`, rojo error; tipografías `@fontsource-variable/archivo` (display/UI condensada), `@fontsource-variable/newsreader` (serif de la cita), `@fontsource-variable/source-sans-3` (cuerpo/teclado); radios y sombras sobrios; fondo con franjas sutiles blanco/negro (guarda franjeada, sin escudo).
- [ ] `app.tsx`: carga contenido (incluido; en nativo intenta `fetch(CONTENT_BASE + 'content.json')` con timeout, valida, guarda en `mo.v1.content` y usa el más reciente en el próximo arranque; si falla, usa caché o incluido); estado de día, progreso, ajustes, modal y vista. `document.documentElement.dataset.theme`/`colorblind`.
- [ ] `QuoteCard`: comilla decorativa, cita en serif grande, autor, rol/época, contexto, enlace "Ver fuente" (`target=_blank rel=noopener`). Sin botón compartir.
- [ ] `GameBoard`: chips de pistas (puesto, época `from–to` o `desde from`, títulos), grilla N×6 con celdas, `aria-label` por fila, animaciones flip/pop y shake con `prefers-reduced-motion`; tira de letras reveladas por pista; contador `intentos/6`.
- [ ] `Keyboard`: layout QWERTY en español (`Ñ` no: teclado A–Z de 26 letras, fila 3 `ENTER Z X C V B N M ⌫`), estados por tecla, soporte `Enter`, `Backspace`, letras físicas, objetivos táctiles ≥ 44 px, botón "Pista (n)" con máx. 2, revela un índice no revelado al azar determinista (primer/último índice oculto) sin consumir intento; deshabilitado si no quedan pistas o la partida terminó.
- [ ] Al terminar (`won`/`lost`): `ResultCard` con nombre completo, nombre de fútbol, puesto, nacionalidad, años, títulos y fuente; actualizar stats una sola vez; mensaje "Vuelve mañana" / "Próximo jugador en X".
- [ ] `ShareButton` único al final: si `status === 'playing'` comparte la cita; si terminó, el resultado; feedback `aria-live` ("Copiado", "Compartido", "No se pudo compartir").
- [ ] `HowToPlay` (modal) y `SourcesView` (`#/fuentes`): lista de frases con fuentes enlazadas y de jugadores; sección de spoilers colapsable para jugadores con índice futuro; aviso de spoiler antes de abrir.
- [ ] Pie: "Fuentes · Descargar APK · App de hinchas, no oficial". Enlace APK a `https://github.com/miravosqueinteresante/mentalidad-olimpista/releases/latest/download/mentalidad-olimpista.apk`.
- [ ] Barra de estadísticas local (jugadas, % ganadas, racha, mejor racha, distribución 1–6) en modal "Estadísticas" o dentro de "Cómo jugar"; interruptor daltónico persistente.
- [ ] Cambio de día: `visibilitychange` + `focus` + timer al próximo cambio de día recargan partida.
- [ ] Tests de componentes: teclear/envía/borrar; fila incompleta no se envía; teclas se colorean; bloqueo tras 6 intentos; pista revela y limita a 2; recarga conserva; ganar muestra tarjeta y compartir resultado; en curso compartir cita; modal cómo jugar; Fuentes lista fuentes; enlace APK correcto.
- [ ] **Verificación:** `npm test`, `npm run build:web`, revisión visual con Playwright/screenshots. Commit `feat: interfaz diaria completa`.

### Task 8: PWA, íconos, E2E y CI

**Files:** `scripts/generate-icons.mjs`, `scripts/generate-content.mjs`, `public/*`, `e2e/app.spec.ts`, `playwright.config.ts`, `.github/workflows/ci.yml`, `.github/workflows/deploy-pages.yml`.

- [ ] `generate-icons.mjs` sin dependencias pesadas: PNG propios (monograma "MO" dorado sobre tinta con franjas) 192, 512, maskable-512, apple-touch-180, favicon; usar `sharp` como devDependency o generar SVG→PNG con sharp.
- [ ] `generate-content.mjs`: emite `public/content.json` con `{ version: __APP_VERSION__, epochDate, quotes, players }` en `prebuild` (o `predev`/`prebuild:web`/`prebuild:native`). Workbox precachea `content.json` (`globPatterns` incluye `json`) y navegación cae a `index.html` salvo `content.json`.
- [ ] Registrar SW con `virtual:pwa-register` (autoUpdate) solo en build web; en nativo no.
- [ ] `playwright.config.ts`: `webServer` `npm run preview -- --port 4173` (o `vite preview`), proyecto chromium mobile (viewport 390×844, touch), baseURL `http://localhost:4173/mentalidad-olimpista/`; `testDir: 'e2e'`, `testMatch` no incluir unit tests.
- [ ] E2E: carga inicial muestra frase y grilla del largo correcto; partida ganada completa (leer palabra del DOM/`data-answer` solo en test o resolver por pistas? usar `page.evaluate` sobre `localStorage`/contenido o atributo `data-testid` con respuesta oculta no recomendable; mejor: exponer en build de test `window.__MO_TEST__` no; el test importa `public/content.json` y calcula el día con la misma lógica); partida perdida; recarga conserva estado; "Cómo jugar"; "Fuentes"; enlace APK; CSP sin errores de consola; manifest y SW presentes.
- [ ] `ci.yml`: en `push`/`pull_request`: checkout@v7, setup-node@v7 (node 24, cache npm), `npm ci`, `npm run typecheck`, `npm run validate:content`, `npm test`, `npm run build:web`, `npx playwright install --with-deps chromium`, `npm run test:e2e`. `permissions: contents: read`.
- [ ] `deploy-pages.yml`: en `push` a `main` y `workflow_dispatch`; `permissions: contents: read, pages: write, id-token: write`; `concurrency: { group: pages, cancel-in-progress: false }`; build + upload-pages-artifact@v3 (`path: dist`) + deploy-pages@v4 (`environment: github-pages`). Seguir patrón de `Datos Publicos/.github/workflows/deploy-pages.yml`.
- [ ] **Verificación:** `npm run icons`, `npm run build:web`, `npm run test:e2e`. Commit `feat: PWA, E2E y workflows`.

### Task 9: Repo en GitHub, Pages y verificación web

- [ ] `gh repo create miravosqueinteresante/mentalidad-olimpista --public --source . --remote origin --push --description "Frase diaria de referentes de Olimpia y Wordle de jugadores del Decano"`.
- [ ] Activar Pages vía Actions: `gh api -X POST repos/miravosqueinteresante/mentalidad-olimpista/pages -f build_type=workflow` (o `PUT` si existe).
- [ ] Esperar CI/deploy en verde; verificar `https://miravosqueinteresante.github.io/mentalidad-olimpista/` con `curl` (200, CSP, manifest, `content.json`, SW), `https://miravosqueinteresante.github.io/mentalidad-olimpista/content.json` con ACAO `*`.
- [ ] Verificación manual en navegador (Playwright) contra la URL publicada: frase, juego, compartir, fuentes, móvil.

### Task 10: Android (Capacitor), firma, APK, dispositivo y release v0.1.0

**Files:** `capacitor.config.ts`, `android/`, `keystore.properties`, `README.md`, `scripts/android-release.mjs` (o script npm), `docs/content/*`.

- [ ] Instalar Capacitor; `npx cap init "Mentalidad Olimpista" com.mentalidadolimpista.app --web-dir dist`; `npx cap add android`; `capacitor.config.ts` con `webDir: 'dist'`, `server.androidScheme: 'https'`, `backgroundColor` acorde, `plugins.Share` si aplica; `android/app/src/main/res/values/strings.xml` con `app_name` y `title_activity_main`; colores de splash/ícono adaptativo (generar mipmaps con `@capacitor/assets` o recurso propio sin escudo oficial); `minSdk 24`.
- [ ] `build:native` con `base: './'` y CSP `connect-src 'self' https://miravosqueinteresante.github.io`; `content.json` incluido en `dist`; `npx cap sync android`; gradle con `versionCode = 1`, `versionName = "0.1.0"`, `signingConfigs.release` leyendo `keystore.properties` si existe.
- [ ] Generar keystore nuevo: `keytool -genkeypair -v -keystore C:\Users\pc\.mentalidad-olimpista\release.keystore -alias mentalidad-olimpista -keyalg RSA -keysize 2048 -validity 10000 -storepass <...> -keypass <...> -dname "CN=Mentalidad Olimpista, OU=App, O=Mentalidad Olimpista, L=Asuncion, C=PY"`. Guardar `keystore.properties` (ignorado). Entregar al usuario las contraseñas por chat y recordatorio de respaldo; nunca commitear.
- [ ] `npm run android:release`: build:native → cap sync → `cd android && gradlew.bat assembleRelease`; verificar APK con `apksigner verify --verbose` y `aapt dump badging` (package, versión, minSdk, targetSdk, label).
- [ ] Instalar en el dispositivo conectado: `adb install -r mentalidad-olimpista.apk`; lanzar con `adb shell monkey -p com.mentalidadolimpista.app 1`; `adb logcat` sin errores; verificar offline poniendo modo avión por `adb shell cmd connectivity airplane-mode enable` y jugando (screenshots con `adb exec-out screencap -p > ...`); restaurar modo avión. Verificar actualización: subir `versionCode`/`versionName` a 0.1.1 localmente, instalar con `-r` sobre la 0.1.0 y confirmar que `localStorage`/progreso persiste; luego el release es v0.1.0 con el build original (recompilar el 0.1.0 antes de publicar).
- [ ] Publicar GitHub Release `v0.1.0`: commit final, `git tag v0.1.0`, `git push origin main --tags`, `gh release create v0.1.0 <apk copia renombrada a mentalidad-olimpista.apk> "mentalidad-olimpista-v0.1.0.apk" --title "Mentalidad Olimpista v0.1.0" --notes "..."`. Verificar `releases/latest/download/mentalidad-olimpista.apk` (HEAD 200/302 a asset) y descargar el asset para reinstalar (`adb install -r`).
- [ ] `README.md`: qué es, capturas/descripción, no oficial, stack, desarrollo (`npm install`, `npm run dev`, tests, validate, build), agregar contenido (append-only, fuentes, validador), publicar web (push a main), publicar APK (pasos de firma, build y `gh release create`, respaldo del keystore), arquitectura de datos, créditos de fuentes, privacidad, licencia de contenido/citas.
- [ ] **Verificación final:** CI en verde en `main`; URL de Pages sirviendo; release con APK descargable; APK instalada y probada en el Redmi (online, offline, actualización); `npm test`, `npm run validate:content`, `npm run test:e2e` en verde; `git status` limpio.

