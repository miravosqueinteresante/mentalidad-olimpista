#!/usr/bin/env node
/**
 * Valida data/quotes.json y data/players.json y genera public/content.json,
 * el paquete que consumen la web y (vía fetch remoto) la APK.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { validateContent } from './validate-content.mjs'

export const EPOCH_DATE = '2027-01-01'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')

export function buildContentBundle(rootDir = root, now = new Date()) {
  const pkg = JSON.parse(readFileSync(resolve(rootDir, 'package.json'), 'utf8'))
  const quotes = JSON.parse(readFileSync(resolve(rootDir, 'data/quotes.json'), 'utf8'))
  const players = JSON.parse(readFileSync(resolve(rootDir, 'data/players.json'), 'utf8'))
  const { errors } = validateContent(quotes, players)
  if (errors.length > 0) {
    throw new Error(`Contenido inválido:\n- ${errors.join('\n- ')}`)
  }
  return {
    version: pkg.version,
    epochDate: EPOCH_DATE,
    generatedAt: now.toISOString(),
    quotes,
    players,
  }
}

const isDirectRun = process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)
if (isDirectRun) {
  try {
    const bundle = buildContentBundle()
    const outDir = resolve(root, 'public')
    mkdirSync(outDir, { recursive: true })
    writeFileSync(resolve(outDir, 'content.json'), `${JSON.stringify(bundle, null, 2)}\n`, 'utf8')
    console.log(
      `content.json generado: ${bundle.quotes.length} frases, ${bundle.players.length} jugadores (v${bundle.version})`,
    )
  } catch (error) {
    console.error(error instanceof Error ? error.message : error)
    process.exit(1)
  }
}
