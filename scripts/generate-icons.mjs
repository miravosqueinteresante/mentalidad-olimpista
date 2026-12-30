#!/usr/bin/env node
/**
 * Genera los íconos PWA de Mentalidad Olimpista (identidad propia: monograma
 * MO dorado con tres estrellas sobre tinta y franjas sutiles; sin escudo oficial).
 */
import { mkdirSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const publicDir = resolve(root, 'public')
const iconsDir = resolve(publicDir, 'icons')

const INK = '#141310'
const GOLD = '#e0b44f'
const GOLD_DEEP = '#b8892d'
const CREAM = '#f4efe4'

function star(cx, cy, r) {
  const points = []
  for (let i = 0; i < 10; i++) {
    const angle = -Math.PI / 2 + (i * Math.PI) / 5
    const radius = i % 2 === 0 ? r : r * 0.42
    points.push(`${(cx + radius * Math.cos(angle)).toFixed(2)},${(cy + radius * Math.sin(angle)).toFixed(2)}`)
  }
  return points.join(' ')
}

/**
 * @param {{ size?: number, monogramScale?: number, rounded?: boolean, starY?: number }} opts
 */
export function buildSvg({ monogramScale = 1, rounded = false, starY = 122 } = {}) {
  const c = 256
  const s = monogramScale
  const tx = (x) => (c + (x - c) * s).toFixed(2)
  const ty = (y) => (c + (y - c) * s).toFixed(2)
  const stars = [216, 256, 296]
    .map((x) => {
      const adjustedY = c + (starY - c) * s
      return `<polygon points="${star(Number(tx(x)), Number(ty(starY)), 11 * s)}" fill="${GOLD}" />`
    })
    .join('\n      ')

  return `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
    <defs>
      <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="${GOLD}" />
        <stop offset="1" stop-color="${GOLD_DEEP}" />
      </linearGradient>
      <clipPath id="clip"><rect width="512" height="512" rx="${rounded ? 108 : 0}" /></clipPath>
    </defs>
    <g clip-path="url(#clip)">
      <rect width="512" height="512" fill="${INK}" />
      <g opacity="0.055" fill="${CREAM}">
        <rect x="38" y="0" width="34" height="512" />
        <rect x="116" y="0" width="34" height="512" />
        <rect x="194" y="0" width="34" height="512" />
        <rect x="272" y="0" width="34" height="512" />
        <rect x="350" y="0" width="34" height="512" />
        <rect x="428" y="0" width="34" height="512" />
      </g>
      <rect x="24" y="24" width="464" height="464" rx="${rounded ? 88 : 18}" fill="none" stroke="${GOLD}" stroke-opacity="0.5" stroke-width="3" />
      <polyline
        points="${tx(112)},${ty(334)} ${tx(112)},${ty(190)} ${tx(168)},${ty(268)} ${tx(224)},${ty(190)} ${tx(224)},${ty(334)}"
        fill="none" stroke="url(#gold)" stroke-width="${(27 * s).toFixed(2)}" stroke-linejoin="round" stroke-linecap="square" />
      <circle cx="${tx(332)}" cy="${ty(262)}" r="${(73 * s).toFixed(2)}" fill="none" stroke="url(#gold)" stroke-width="${(27 * s).toFixed(2)}" />
      ${stars}
    </g>
  </svg>`
}

async function writeIcon(name, svg, size) {
  const out = resolve(publicDir, name)
  await sharp(Buffer.from(svg)).resize(size, size).png().toFile(out)
  console.log(`icono: ${name} (${size}×${size})`)
}

async function main() {
  mkdirSync(iconsDir, { recursive: true })
  const full = buildSvg({ monogramScale: 1 })
  const maskable = buildSvg({ monogramScale: 0.76, starY: 138 })
  const rounded = buildSvg({ monogramScale: 0.9, rounded: true })

  await writeIcon('favicon-32.png', rounded, 32)
  await writeIcon('favicon-48.png', rounded, 48)
  await writeIcon('apple-touch-icon.png', full, 180)
  await writeIcon('icons/icon-192.png', full, 192)
  await writeIcon('icons/icon-512.png', full, 512)
  await writeIcon('icons/maskable-512.png', maskable, 512)
}

const isDirectRun = process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)
if (isDirectRun) {
  main().catch((error) => {
    console.error(error)
    process.exit(1)
  })
}
