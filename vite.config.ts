import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { defineConfig, type Plugin } from 'vitest/config'
import preact from '@preact/preset-vite'
import { VitePWA } from 'vite-plugin-pwa'

const pkg = JSON.parse(
  readFileSync(new URL('./package.json', import.meta.url), 'utf8'),
) as { version: string }

const SITE_BASE = '/mentalidad-olimpista/'
const CONTENT_BASE = 'https://miravosqueinteresante.github.io/mentalidad-olimpista/'

const WEB_CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self'",
  "manifest-src 'self'",
  "worker-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'none'",
].join('; ')

const NATIVE_CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  `connect-src 'self' ${new URL(CONTENT_BASE).origin}`,
  "manifest-src 'self'",
  "worker-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'none'",
].join('; ')

export default defineConfig(({ mode }) => {
  const isNative = mode === 'native'
  const base = isNative ? './' : SITE_BASE
  const csp = isNative ? NATIVE_CSP : WEB_CSP

  const cspPlugin: Plugin = {
    name: 'mentalidad-olimpista-csp',
    apply: 'build',
    transformIndexHtml(html) {
      return html.replace(
        /<head(\s[^>]*)?>/i,
        (head) => `${head}\n    <meta http-equiv="Content-Security-Policy" content="${csp}" />`,
      )
    },
  }

  return {
    base,
    define: {
      __APP_VERSION__: JSON.stringify(pkg.version),
      __CONTENT_BASE__: JSON.stringify(CONTENT_BASE),
      __IS_NATIVE__: JSON.stringify(isNative),
    },
    plugins: [
      preact(),
      ...(isNative
        ? []
        : [
            VitePWA({
              registerType: 'autoUpdate',
              injectRegister: null,
              includeAssets: ['favicon-32.png', 'apple-touch-icon.png', 'icons/*.png'],
              manifest: {
                name: 'Mentalidad Olimpista',
                short_name: 'Mentalidad Olimpista',
                description:
                  'La frase del día de un referente de Olimpia y un Wordle de nombres de jugadores del Decano. App de hinchas, no oficial.',
                lang: 'es-PY',
                start_url: SITE_BASE,
                scope: SITE_BASE,
                display: 'standalone',
                orientation: 'portrait-primary',
                background_color: '#141310',
                theme_color: '#141310',
                icons: [
                  { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' },
                  { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' },
                  {
                    src: 'icons/maskable-512.png',
                    sizes: '512x512',
                    type: 'image/png',
                    purpose: 'maskable',
                  },
                ],
              },
              workbox: {
                globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2,json}'],
                navigateFallback: `${SITE_BASE}index.html`,
                navigateFallbackDenylist: [/content\.json$/, /manifest\.webmanifest$/],
                cleanupOutdatedCaches: true,
                clientsClaim: true,
                skipWaiting: true,
              },
            }),
          ]),
      cspPlugin,
    ],
    resolve: {
      alias: (isNative
        ? {
            'virtual:pwa-register': fileURLToPath(
              new URL('./src/platform/pwa-register-stub.ts', import.meta.url),
            ),
          }
        : {}) as Record<string, string>,
    },
    build: { target: 'es2022' },
    server: { port: 5173 },
    test: {
      include: ['src/**/*.test.{ts,tsx}', 'scripts/**/*.test.mjs'],
      environment: 'jsdom',
      setupFiles: './src/test/setup.ts',
      globals: true,
      css: true,
      // En máquinas con poca CPU libre, abrir varios jsdom en paralelo agota el
      // tiempo de arranque de los workers; los archivos corren en serie.
      fileParallelism: false,
      testTimeout: 30_000,
      hookTimeout: 30_000,
    },
  }
})
