#!/usr/bin/env node
/**
 * Copia la APK release recién compilada a `release/` con dos nombres:
 * `mentalidad-olimpista-v<versión>.apk` (copia versionada para el Release)
 * y `mentalidad-olimpista.apk` (nombre fijo que usa el enlace estable de la web).
 * La carpeta `release/` está ignorada por git: los binarios se publican como
 * assets de GitHub Releases, no en el repo.
 */
import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const { version } = JSON.parse(readFileSync(resolve(root, 'package.json'), 'utf8'))
const apk = resolve(root, 'android/app/build/outputs/apk/release/app-release.apk')

if (!existsSync(apk)) {
  console.error(`No se encontró la APK release en ${apk}. Corré primero gradlew assembleRelease.`)
  process.exit(1)
}

const outDir = resolve(root, 'release')
mkdirSync(outDir, { recursive: true })
const versioned = resolve(outDir, `mentalidad-olimpista-v${version}.apk`)
const stable = resolve(outDir, 'mentalidad-olimpista.apk')
copyFileSync(apk, versioned)
copyFileSync(apk, stable)

const mb = (statSync(stable).size / (1024 * 1024)).toFixed(2)
console.log(`APK lista (${mb} MB):`)
console.log(`  release/mentalidad-olimpista-v${version}.apk`)
console.log('  release/mentalidad-olimpista.apk')
