# Fuentes

Copias sin modificar del **subset latin** de las fuentes variables de `@fontsource-variable/*`
(paquetes fijados en `package.json` / `package-lock.json`):

| Archivo | Origen | Licencia |
| --- | --- | --- |
| `archivo-latin-wght-normal.woff2` | `@fontsource-variable/archivo` (Archivo, Omnibus-Type) | SIL Open Font License 1.1 |
| `newsreader-latin-wght-normal.woff2` | `@fontsource-variable/newsreader` (Newsreader, Production Type) | SIL Open Font License 1.1 |
| `newsreader-latin-wght-italic.woff2` | `@fontsource-variable/newsreader` (Newsreader Italic, Production Type) | SIL Open Font License 1.1 |
| `source-sans-3-latin-wght-normal.woff2` | `@fontsource-variable/source-sans-3` (Source Sans 3, Adobe) | SIL Open Font License 1.1 |

Se sirven self-hosted desde `src/styles/fonts.css`. Solo se carga el subset latin porque la UI es
es-PY (ASCII, acentos, ñ, signos de apertura, comillas y guiones); los glifos que no están en el
subset (★, →) caen a la fuente del sistema. Al actualizar los paquetes de fontsource, volver a
copiar estos cuatro archivos y sus `unicode-range` desde `index.css` / `wght-italic.css`.
