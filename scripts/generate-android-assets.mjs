#!/usr/bin/env node
/**
 * Genera los íconos adaptativos y las pantallas de carga (splash) del proyecto
 * Android con la identidad propia de Mentalidad Olimpista (monograma MO dorado
 * con tres estrellas sobre tinta y franjas; sin escudo oficial ni fotos).
 * Se ejecuta después de `npx cap add android`.
 */
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const resDir = resolve(root, 'android/app/src/main/res')

const INK = '#141310'
const GOLD = '#e0b44f'
const GOLD_DEEP = '#b8892d'
const CREAM = '#f4efe4'

function star(cx, cy, r) {
  const points = []
  for (let i = 0; i < 10; i++) {
    const angle = -Math.PI / 2 + (i * Math.PI) / 5
    const radius = i % 2 === 0 ? r : r * 0.42
    points.push(
      `${(cx + radius * Math.cos(angle)).toFixed(2)},${(cy + radius * Math.sin(angle)).toFixed(2)}`,
    )
  }
  return points.join(' ')
}

/** Monograma MO + tres estrellas (mismo dibujo que los íconos PWA), sin fondo. */
function monogramMarkup(scale = 1) {
  const s = scale
  const c = 256
  const tx = (x) => (c + (x - c) * s).toFixed(2)
  const ty = (y) => (c + (y - c) * s).toFixed(2)
  const stars = [216, 256, 296]
    .map((x) => `<polygon points="${star(Number(tx(x)), Number(ty(122)), 11 * s)}" fill="${GOLD}" />`)
    .join('\n      ')
  return `
      <polyline
        points="${tx(112)},${ty(334)} ${tx(112)},${ty(190)} ${tx(168)},${ty(268)} ${tx(224)},${ty(190)} ${tx(224)},${ty(334)}"
        fill="none" stroke="url(#gold)" stroke-width="${(27 * s).toFixed(2)}" stroke-linejoin="round" stroke-linecap="square" />
      <circle cx="${tx(332)}" cy="${ty(262)}" r="${(73 * s).toFixed(2)}" fill="none" stroke="url(#gold)" stroke-width="${(27 * s).toFixed(2)}" />
      ${stars}`
}

function goldDefs() {
  return `<defs>
      <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="${GOLD}" />
        <stop offset="1" stop-color="${GOLD_DEEP}" />
      </linearGradient>
    </defs>`
}

function foregroundSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
    ${goldDefs()}
    <g transform="translate(256 256) scale(0.82) translate(-256 -256)">
      ${monogramMarkup(1)}
    </g>
  </svg>`
}

function fullIconSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
    ${goldDefs()}
    <rect width="512" height="512" rx="104" fill="${INK}" />
    <g opacity="0.055" fill="${CREAM}">
      <rect x="38" y="0" width="34" height="512" />
      <rect x="116" y="0" width="34" height="512" />
      <rect x="194" y="0" width="34" height="512" />
      <rect x="272" y="0" width="34" height="512" />
      <rect x="350" y="0" width="34" height="512" />
      <rect x="428" y="0" width="34" height="512" />
    </g>
    <rect x="26" y="26" width="460" height="460" rx="86" fill="none" stroke="${GOLD}" stroke-opacity="0.5" stroke-width="3" />
    ${monogramMarkup(0.96)}
  </svg>`
}

function splashSvg(width, height) {
  const min = Math.min(width, height)
  const mark = min * 0.42
  const scale = mark / 512
  let stripes = ''
  const stripeWidth = Math.max(6, min * 0.055)
  for (let x = stripeWidth; x < width; x += stripeWidth * 2.6) {
    stripes += `<rect x="${x.toFixed(1)}" y="0" width="${stripeWidth.toFixed(1)}" height="${height}" />`
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
    ${goldDefs()}
    <rect width="${width}" height="${height}" fill="${INK}" />
    <g opacity="0.05" fill="${CREAM}">${stripes}</g>
    <g transform="translate(${width / 2 - 256 * scale} ${height / 2 - 256 * scale}) scale(${scale})">
      ${monogramMarkup(1)}
    </g>
    <g transform="translate(0 ${height * 0.11})">
      <text x="${width / 2}" y="${height / 2 + mark * 0.72}" text-anchor="middle"
        font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-size="${Math.max(14, min * 0.06)}"
        fill="${GOLD}" opacity="0.9">Mentalidad Olimpista</text>
    </g>
  </svg>`
}

const DENSITIES = { mdpi: 48, hdpi: 72, xhdpi: 96, xxhdpi: 144, xxxhdpi: 192 }

async function writeLauncherIcons() {
  for (const [density, size] of Object.entries(DENSITIES)) {
    const dir = resolve(resDir, `mipmap-${density}`)
    const full = Buffer.from(fullIconSvg())
    await sharp(full).resize(size, size).png().toFile(resolve(dir, 'ic_launcher.png'))

    // Ícono redondo: mismo dibujo recortado en círculo.
    const circle = Buffer.from(
      `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"><circle cx="${size / 2}" cy="${size / 2}" r="${size / 2}" fill="#fff"/></svg>`,
    )
    await sharp(full)
      .resize(size, size)
      .composite([{ input: circle, blend: 'dest-in' }])
      .png()
      .toFile(resolve(dir, 'ic_launcher_round.png'))

    // Primer plano adaptativo: 108dp de lienzo (el sistema recorta la zona segura).
    const fgSize = Math.round((size * 108) / 48)
    await sharp(Buffer.from(foregroundSvg()))
      .resize(fgSize, fgSize)
      .png()
      .toFile(resolve(dir, 'ic_launcher_foreground.png'))
    console.log(`mipmap-${density}: ${size}px (foreground ${fgSize}px)`)
  }
}

async function writeSplashes() {
  for (const dirName of readdirSync(resDir)) {
    if (!dirName.startsWith('drawable')) continue
    const file = resolve(resDir, dirName, 'splash.png')
    if (!existsSync(file)) continue
    const meta = await sharp(file).metadata()
    const width = meta.width ?? 480
    const height = meta.height ?? 320
    await sharp(Buffer.from(splashSvg(width, height))).png().toFile(file)
    console.log(`${dirName}/splash.png: ${width}×${height}`)
  }
}

/** Color de fondo del ícono adaptativo y de la pantalla de carga. */
function writeValues() {
  writeFileSync(
    resolve(resDir, 'values/ic_launcher_background.xml'),
    `<?xml version="1.0" encoding="utf-8"?>
<resources>
    <color name="ic_launcher_background">${INK}</color>
</resources>
`,
    'utf8',
  )
  const stylesPath = resolve(resDir, 'values/styles.xml')
  let styles = readFileSync(stylesPath, 'utf8')
  if (!styles.includes('windowSplashScreenBackground')) {
    styles = styles.replace(
      /(<style name="AppTheme\.NoActionBarLaunch" parent="Theme\.SplashScreen">)([\s\S]*?)(<\/style>)/,
      `$1
        <item name="android:background">@drawable/splash</item>
        <item name="windowSplashScreenBackground">@color/ic_launcher_background</item>
        <item name="windowSplashScreenAnimatedIcon">@mipmap/ic_launcher_foreground</item>
        <item name="postSplashScreenTheme">@style/AppTheme.NoActionBar</item>$3`,
    )
    writeFileSync(stylesPath, styles, 'utf8')
  }
  console.log('values: fondo del ícono y splash actualizados')
}

async function main() {
  if (!existsSync(resDir)) {
    console.error('No existe android/app/src/main/res. Corré primero `npx cap add android`.')
    process.exit(1)
  }
  writeValues()
  await writeLauncherIcons()
  await writeSplashes()
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
