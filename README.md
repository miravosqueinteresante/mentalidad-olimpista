# Mentalidad Olimpista

App diaria para hinchas del Club Olimpia (Asunción): una frase textual y verificada de un referente franjeado y, debajo, un Wordle de nombres de fútbol de jugadores que pasaron por el Decano. Un solo desafío por día, igual para todos, que cambia a la medianoche de Paraguay.

- **Web (PWA instalable, offline):** <https://miravosqueinteresante.github.io/mentalidad-olimpista/>
- **APK Android firmada:** <https://github.com/miravosqueinteresante/mentalidad-olimpista/releases/latest/download/mentalidad-olimpista.apk>

> **App de hinchas, no oficial.** Sin afiliación con el Club Olimpia. No usa escudo oficial ni fotos: la identidad (monograma «MO», tres estrellas, papel y dorado) es propia. Las citas pertenecen a sus autores y se reproducen de forma breve con atribución y enlace a la fuente.

## Cómo funciona

- **Frase del día:** cita textual de un jugador, técnico o dirigente de Olimpia, con autor, contexto, año y enlace «Ver fuente».
- **El jugador del día:** Wordle con el nombre de fútbol del jugador (sin tildes ni Ñ, 4–12 letras), 6 intentos, verde/amarillo/gris con reglas de letras repetidas. Pistas siempre visibles: puesto, época y títulos. Botón **Pista** (hasta 2 letras, no gasta intentos).
- **Un único botón «Compartir», al final:** mientras se juega comparte la frase del día; al terminar comparte la grilla de colores del resultado sin spoilers (y en modo daltónico usa símbolos).
- **Estadísticas locales:** jugadas, % ganadas, racha actual, mejor racha, distribución 1–6 y modo daltónico. Todo queda en `localStorage` de ese dispositivo.
- **Fuentes:** vista `#/fuentes` con todas las frases y jugadores, sus fuentes enlazadas y fecha de verificación (`verifiedAt`). Los jugadores están detrás de un aviso de spoiler.
- Sin backend, sin cuentas, sin cookies, sin analytics y sin pedidos a terceros en runtime (CSP `default-src 'self'`).

## Stack

- **Web:** Vite 8 + Preact 10 + TypeScript, CSS propio con design tokens (sin framework de UI), `vite-plugin-pwa` 2 (Workbox) para service worker y manifest, fuentes variables self-hosted (`@fontsource-variable/archivo`, `newsreader`, `source-sans-3`).
- **Tests:** Vitest + Testing Library + jsdom; Playwright (Chromium móvil, reloj congelado en el día 0).
- **Android:** Capacitor 9 + `@capacitor/share` (APK firmada localmente; sin código nativo propio salvo configuración).
- **CI:** GitHub Actions (`ci.yml` valida y corre E2E; `deploy-pages.yml` publica `dist/` en Pages).

## Desarrollo

Requisitos: Node 24+, npm 11+, git. Para el APK: JDK 21 y Android SDK (platform-tools, build-tools).

```bash
npm install
npm run dev            # http://localhost:5173/mentalidad-olimpista/
npm test               # Vitest (unitarios + componentes + validador)
npm run typecheck
npm run validate:content
npm run build:web      # genera public/content.json, chequea tipos y compila a dist/
npm run icons          # regenera íconos PWA en public/
npm run test:e2e       # Playwright contra `vite preview` (requiere build:web previo)
```

`npm run build:web` ejecuta `scripts/generate-content.mjs`, que valida `data/quotes.json` y `data/players.json` y emite `public/content.json` (ignorado por git) con `version`, `epochDate`, `quotes` y `players`. El service worker precachea todo, incluido `content.json`.

## Contenido y fuentes

- `data/quotes.json` — 49 frases textuales de 18 autores (mínimo: 20 frases / 10 autores).
- `data/players.json` — 70 jugadores de los planteles campeones de la Copa Libertadores 1979, 1990 y 2002 (mínimo: 55; al menos uno por copa). 67 tienen `wordleWord` elegible en 9 largos distintos (4 a 12 letras); los demás quedan en la base y en «Fuentes» con `wordleWord: null`.
- `docs/content/quotes-research.md` y `docs/content/players-research.md` — metodología, manifiesto de fuentes, exclusiones justificadas y limitaciones.
- Cada frase y cada jugador tienen al menos una URL `http(s)` y `verifiedAt`. Nada se inventó ni se rellenó para llegar a los mínimos.

### Reglas para agregar o corregir contenido

1. **Solo fuentes verificables.** Investigar, editar el JSON y correr `npm run validate:content`. El validador bloquea entradas sin fuente, URLs inválidas, ids duplicados, `wordleWord` inválido o repetido, `from > to`, títulos faltantes en campeones y cualquier caída de los mínimos de cobertura.
2. **Pools append-only.** Nunca insertar, reordenar ni quitar entradas del medio. Se agrega **solo al final**. Editar el texto de una entrada existente (corrección) está permitido; eliminarla exige reemplazo en la misma posición.
3. **`releaseDay` para contenido nuevo después del lanzamiento.** El lote de lanzamiento no lleva `releaseDay`: ocupa los días 0..N−1 en orden. Toda entrada agregada más tarde debe llevar `releaseDay` entero, **≥ su índice** (en frases) o **≥ su índice dentro del pozo elegible** (en jugadores) y **mayor que el día actual**; el validador rechaza días ocupados. Así nunca cambia un día ya publicado ni el actual.
4. **Selección diaria (`src/content/daily.ts`).** `EPOCH_DATE = '2027-01-01'`; `dayIndex` son los días calendario en `America/Asuncion`. `pickDaily(pool, dayIndex, dayKey)`: si hay una entrada con `releaseDay === dayIndex`, sale esa; si no, se elige de forma determinista entre las elegibles (`releaseDay ≤ dayIndex`) con un hash de `dayKey` (frase y jugador usan claves distintas); antes del epoch se usa `pool[mod(dayIndex, len)]`.
5. **`wordleWord`:** `^[A-Z]{4,12}$`, único, sin tildes ni Ñ, sin espacios. Es el nombre de fútbol más reconocible en una palabra; si el nombre natural choca con otro jugador se usa una variante reconocible (p. ej. `JUANRAMIREZ`, `JULIOCACERES`, `NERIFRANCO`) o queda `null`.
6. **`from`/`to`:** en el lote de lanzamiento documentan los años de las copas en las que el jugador integra el plantel campeón (p. ej. `1979` o `1979–1990`); no son una biografía completa de su paso por el club. Se muestran como época del jugador.

## Publicar la web (GitHub Pages)

- El repo es público: `miravosqueinteresante/mentalidad-olimpista`.
- Cada push a `main` dispara `.github/workflows/ci.yml` (íconos, typecheck, validador, tests, build y E2E) y `.github/workflows/deploy-pages.yml` (build y despliegue del artefacto `dist/` con Pages).
- Pages debe estar configurado con origen **GitHub Actions** (no rama). Con `gh`:
  ```bash
  gh api -X POST repos/miravosqueinteresante/mentalidad-olimpista/pages -f build_type=workflow
  ```
- Verificación: `curl -I https://miravosqueinteresante.github.io/mentalidad-olimpista/` (200), `.../content.json` (200 y `Access-Control-Allow-Origin: *`), `.../sw.js` y `.../manifest.webmanifest`.

## Publicar el APK (firma local + GitHub Release)

La APK se compila y firma **localmente**; el repo solo publica el binario como asset de un Release. No hay workflow de release ni secretos de firma en GitHub.

### Keystore (una sola vez)

- Ubicación: `C:\Users\pc\.mentalidad-olimpista\release.keystore` (fuera del repo). Alias: `mentalidad-olimpista`.
- `keystore.properties` se crea en la raíz del repo (ignorado por git: `keystore.properties`, `*.keystore`, `*.jks`), con `storeFile`, `storePassword`, `keyAlias`, `keyPassword`.
- **Respaldá el keystore y sus contraseñas en un lugar seguro.** Sin ese archivo no se pueden publicar actualizaciones que Android acepte como actualización de la app instalada.
- No se reutiliza ningún otro keystore del sistema ni de otros proyectos.

### Compilar y publicar

```bash
npm run android:release   # build:native (base ./, CSP nativa) + cap sync + gradlew assembleRelease
```

- Salida de Gradle: `android/app/build/outputs/apk/release/app-release.apk`. El script `scripts/android-release.mjs` la copia a `release/mentalidad-olimpista-v<versión>.apk` y `release/mentalidad-olimpista.apk`.
- Verificar antes de publicar: `apksigner verify --verbose` y `aapt dump badging` (package `com.mentalidadolimpista.app`, `versionName`, `minSdk 24`, label «Mentalidad Olimpista»).
- Prueba en dispositivo conectado (adb): instalar con `adb install -r`, jugar online y en modo avión, y probar una actualización con `versionCode` mayor conservando el progreso.
- Publicar el Release (el asset con nombre fijo es el que usa el enlace «Descargar APK» de la web):
  ```bash
  git tag v0.1.0
  git push origin main --tags
  gh release create v0.1.0 release/mentalidad-olimpista-v0.1.0.apk release/mentalidad-olimpista.apk \
    --title "Mentalidad Olimpista v0.1.0" --notes "Primera versión: 38 frases verificadas y 70 jugadores de los planteles campeones 1979, 1990 y 2002."
  ```
  El enlace estable `https://github.com/miravosqueinteresante/mentalidad-olimpista/releases/latest/download/mentalidad-olimpista.apk` siempre apunta al último Release. Para una versión nueva, subir `versionName`/`versionCode` en `package.json` y `android/app/build.gradle`, actualizar `public/content.json` vía build y repetir.

### Actualización de contenido sin nueva APK

La APK incluye `content.json` compilado y, al iniciar con red, hace `fetch` de `https://miravosqueinteresante.github.io/mentalidad-olimpista/content.json` (origen permitido en la CSP nativa, CORS `*` en Pages). Valida la forma, la guarda en `localStorage` (`mo.v1.content`) y la aplica **en el siguiente inicio**, nunca a mitad de una partida. Si no hay red o el contenido remoto es inválido, usa la última copia válida o el contenido incluido. En web, el service worker actualiza el shell y `content.json` está precacheado.

## Privacidad

Sin cuentas, cookies, analytics ni servidores propios. El progreso (`mo.v1.progress`), las estadísticas (`mo.v1.stats`), los ajustes (`mo.v1.settings`) y la caché de contenido (`mo.v1.content`) viven solo en `localStorage` del dispositivo. Lo único que sale de la app es la petición de `content.json` a Pages desde la APK y los enlaces externos que el usuario decida abrir.

## Estructura

```text
src/
  app.tsx  main.tsx           arranque, ruta #/fuentes, cambio de día, refresco de contenido
  content/  types.ts daily.ts content.ts     esquema, selección diaria, contenido incluido/remoto
  game/     normalize.ts wordle.ts hints.ts  motor Wordle puro y pistas
  storage/  storage.ts stats.ts              localStorage seguro, progreso, stats, ajustes
  share/    share.ts                         textos para compartir (frase / grilla sin spoilers)
  platform/ platform.ts assets.ts            detección web/APK, Web Share / portapapeles / plugin
  ui/       DailyExperience.tsx QuoteCard.tsx GameBoard.tsx Keyboard.tsx ResultCard.tsx
            HowToPlay.tsx StatsModal.tsx SourcesView.tsx Modal.tsx icons.tsx
  styles/   tokens.css app.css
data/       quotes.json players.json         contenido verificado (fuente de verdad)
scripts/    validate-content.mjs generate-content.mjs generate-icons.mjs android-release.mjs
e2e/        app.spec.ts                     Playwright
android/                                    proyecto Capacitor (se versiona; builds ignorados)
docs/       superpowers/specs, superpowers/plans, content/*.md, design/*.md
```

## Créditos y contenido

- Investigación y redacción: asistente, a partir de las fuentes listadas en `docs/content/` y en la propia app (web oficial del Club Olimpia, CONMEBOL, ABC Color, Última Hora, La Nación, D10, Versus, ESPN, Goal.com, BDFA, Transfermarkt, 7a0, RSSSF, Wikipedia, Imortais do Futebol, Ahendu, Blogolimpia).
- Las citas pertenecen a sus autores y se reproducen de forma breve, con atribución, contexto y enlace a la fuente. Si sos autor o derecho-habiente y querés corregir o retirar un contenido, se hace a pedido.
- El código de la app es propio. Las fuentes tipográficas son open source (SIL OFL) y se sirven self-hosted.

## Roadmap de contenido

- **Fase 2:** jugadores del primer equipo 2016–2026 y plantel actual, con fuente y `releaseDay` futuro.
- **Fase 3:** ampliación histórica continua con fuentes verificadas.
