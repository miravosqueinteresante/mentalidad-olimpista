#!/usr/bin/env node
/**
 * Validador de contenido de Mentalidad Olimpista.
 * Uso: node scripts/validate-content.mjs
 * Reglas: esquema, fuentes obligatorias, unicidad, mínimos de lanzamiento.
 */
import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

export const ROLES = ['jugador', 'tecnico', 'dirigente']
export const POSITIONS = ['arquero', 'defensor', 'mediocampista', 'delantero']
export const TAGS = [
  'libertadores-1979',
  'libertadores-1990',
  'libertadores-2002',
  'ultimos-10',
  'actual',
]
export const LIBERTADORES_TAGS = ['libertadores-1979', 'libertadores-1990', 'libertadores-2002']

export const MINIMUMS = {
  quotes: 20,
  authors: 10,
  players: 55,
  wordlePool: 40,
  wordLengths: 4,
}

const WORD_RE = /^[A-Z]{4,12}$/
const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/

const isObject = (v) => typeof v === 'object' && v !== null && !Array.isArray(v)
const nonEmpty = (v) => typeof v === 'string' && v.trim().length > 0
const isHttpUrl = (v) => {
  if (typeof v !== 'string') return false
  try {
    const url = new URL(v)
    return url.protocol === 'http:' || url.protocol === 'https:'
  } catch {
    return false
  }
}
const isDate = (v) => typeof v === 'string' && DATE_RE.test(v) && !Number.isNaN(Date.parse(v))
const normText = (text) =>
  text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()

function validateQuotes(quotes, errors) {
  if (!Array.isArray(quotes)) {
    errors.push('quotes.json debe ser un array')
    return
  }
  const ids = new Set()
  const texts = new Map()
  const authors = new Set()
  const scheduledDays = new Set()

  quotes.forEach((q, i) => {
    const at = `quotes[${i}]${isObject(q) && nonEmpty(q.id) ? ` (${q.id})` : ''}`
    if (!isObject(q)) {
      errors.push(`${at}: no es un objeto`)
      return
    }
    if (!nonEmpty(q.id) || !SLUG_RE.test(q.id)) errors.push(`${at}.id: slug kebab-case obligatorio`)
    else if (ids.has(q.id)) errors.push(`${at}.id: duplicado`)
    else ids.add(q.id)

    if (q.releaseDay !== undefined) {
      if (!(Number.isInteger(q.releaseDay) && q.releaseDay >= 0)) {
        errors.push(`${at}.releaseDay: entero ≥ 0`)
      } else if (q.releaseDay < i) {
        errors.push(`${at}.releaseDay: debe ser ≥ índice (${i})`)
      }
    }
    const effectiveReleaseDay = Number.isInteger(q.releaseDay) && q.releaseDay >= 0 ? q.releaseDay : i
    if (scheduledDays.has(effectiveReleaseDay)) {
      errors.push(`${at}.releaseDay: día ${effectiveReleaseDay} ya ocupado por otra frase`)
    } else {
      scheduledDays.add(effectiveReleaseDay)
    }

    if (!nonEmpty(q.text)) errors.push(`${at}.text: obligatorio`)
    else {
      const length = [...q.text].length
      if (length > 280) errors.push(`${at}.text: supera 280 caracteres (${length})`)
      const key = normText(q.text)
      if (key.length > 0) {
        if (texts.has(key)) errors.push(`${at}.text: duplicado de ${texts.get(key)}`)
        else texts.set(key, q.id ?? `#${i}`)
      }
    }

    if (!nonEmpty(q.context)) errors.push(`${at}.context: obligatorio`)
    else if ([...q.context].length > 140) errors.push(`${at}.context: supera 140 caracteres`)

    if (q.year !== null && !(Number.isInteger(q.year) && q.year >= 1900 && q.year <= 2100)) {
      errors.push(`${at}.year: entero 1900–2100 o null`)
    }
    if (!isDate(q.verifiedAt)) errors.push(`${at}.verifiedAt: fecha YYYY-MM-DD obligatoria`)

    if (!isObject(q.author)) {
      errors.push(`${at}.author: obligatorio`)
    } else {
      if (!nonEmpty(q.author.id) || !SLUG_RE.test(q.author.id)) {
        errors.push(`${at}.author.id: slug kebab-case obligatorio`)
      } else authors.add(q.author.id)
      if (!nonEmpty(q.author.name)) errors.push(`${at}.author.name: obligatorio`)
      if (!ROLES.includes(q.author.role)) errors.push(`${at}.author.role: inválido (${q.author.role})`)
      if (q.author.era !== undefined && typeof q.author.era !== 'string') {
        errors.push(`${at}.author.era: debe ser texto`)
      }
    }

    if (!isObject(q.source)) {
      errors.push(`${at}.source: obligatorio`)
    } else {
      if (!nonEmpty(q.source.outlet)) errors.push(`${at}.source.outlet: obligatorio`)
      if (!isHttpUrl(q.source.url)) errors.push(`${at}.source.url: URL http(s) obligatoria`)
      if (q.source.title != null && typeof q.source.title !== 'string') {
        errors.push(`${at}.source.title: debe ser texto`)
      }
      if (q.source.publishedAt != null && typeof q.source.publishedAt !== 'string') {
        errors.push(`${at}.source.publishedAt: debe ser texto o null`)
      }
    }
    if (q.notes !== undefined && typeof q.notes !== 'string') {
      errors.push(`${at}.notes: debe ser texto`)
    }
  })

  if (quotes.length < MINIMUMS.quotes) {
    errors.push(`Cobertura: se requieren al menos ${MINIMUMS.quotes} frases verificadas (hay ${quotes.length})`)
  }
  if (authors.size < MINIMUMS.authors) {
    errors.push(`Cobertura: se requieren al menos ${MINIMUMS.authors} autores distintos (hay ${authors.size})`)
  }
}

function validatePlayers(players, errors) {
  if (!Array.isArray(players)) {
    errors.push('players.json debe ser un array')
    return
  }
  const ids = new Set()
  const words = new Set()
  const lengths = new Set()
  const perTag = Object.fromEntries(LIBERTADORES_TAGS.map((tag) => [tag, 0]))
  const scheduledDays = new Set()
  let pool = 0
  let poolIndexCounter = 0

  players.forEach((p, i) => {
    const at = `players[${i}]${isObject(p) && nonEmpty(p.id) ? ` (${p.id})` : ''}`
    if (!isObject(p)) {
      errors.push(`${at}: no es un objeto`)
      return
    }
    if (!nonEmpty(p.id) || !SLUG_RE.test(p.id)) errors.push(`${at}.id: slug kebab-case obligatorio`)
    else if (ids.has(p.id)) errors.push(`${at}.id: duplicado`)
    else ids.add(p.id)

    // El calendario del juego usa el índice dentro del pozo elegible (no el
    // del archivo completo): los jugadores con wordleWord null no ocupan día.
    const eligibleForPool = p.wordleWord !== null && p.wordleWord !== undefined
    const poolIndex = eligibleForPool ? poolIndexCounter++ : -1
    if (p.releaseDay !== undefined) {
      if (!(Number.isInteger(p.releaseDay) && p.releaseDay >= 0)) {
        errors.push(`${at}.releaseDay: entero ≥ 0`)
      } else if (eligibleForPool && p.releaseDay < poolIndex) {
        errors.push(`${at}.releaseDay: debe ser ≥ índice en el pozo (${poolIndex})`)
      }
    }
    if (eligibleForPool) {
      const effectiveReleaseDay =
        Number.isInteger(p.releaseDay) && p.releaseDay >= 0 ? p.releaseDay : poolIndex
      if (scheduledDays.has(effectiveReleaseDay)) {
        errors.push(`${at}.releaseDay: día ${effectiveReleaseDay} ya ocupado por otro jugador`)
      } else {
        scheduledDays.add(effectiveReleaseDay)
      }
    }

    if (!nonEmpty(p.name)) errors.push(`${at}.name: obligatorio`)
    if (!nonEmpty(p.knownAs)) errors.push(`${at}.knownAs: obligatorio`)
    if (!nonEmpty(p.nationality)) errors.push(`${at}.nationality: obligatorio`)
    if (!POSITIONS.includes(p.position)) errors.push(`${at}.position: inválido (${p.position})`)

    if (!(Number.isInteger(p.from) && p.from >= 1900 && p.from <= 2100)) {
      errors.push(`${at}.from: año entero obligatorio`)
    }
    if (p.to !== null && !(Number.isInteger(p.to) && p.to >= 1900 && p.to <= 2100)) {
      errors.push(`${at}.to: año entero o null`)
    }
    if (Number.isInteger(p.from) && Number.isInteger(p.to) && p.from > p.to) {
      errors.push(`${at}: from (${p.from}) > to (${p.to})`)
    }

    const tagsOk = Array.isArray(p.tags) && p.tags.length > 0 && p.tags.every((t) => TAGS.includes(t))
    if (!tagsOk) errors.push(`${at}.tags: array no vacío de tags válidos`)
    else {
      if (new Set(p.tags).size !== p.tags.length) errors.push(`${at}.tags: contiene duplicados`)
      for (const tag of p.tags) {
        if (tag in perTag) perTag[tag]++
      }
    }

    if (!Array.isArray(p.titles) || p.titles.some((t) => !nonEmpty(t))) {
      errors.push(`${at}.titles: array de textos no vacíos`)
    } else {
      const needsTitle = tagsOk && p.tags.some((t) => LIBERTADORES_TAGS.includes(t))
      if (needsTitle && p.titles.length === 0) {
        errors.push(`${at}.titles: un campeón de Libertadores debe tener al menos un título`)
      }
    }

    if (!Array.isArray(p.sources) || p.sources.length === 0) {
      errors.push(`${at}.sources: al menos una fuente`)
    } else {
      p.sources.forEach((s, si) => {
        if (!isObject(s) || !nonEmpty(s.outlet) || !isHttpUrl(s.url)) {
          errors.push(`${at}.sources[${si}]: outlet y URL http(s) obligatorios`)
        }
      })
    }

    if (!isDate(p.verifiedAt)) errors.push(`${at}.verifiedAt: fecha YYYY-MM-DD obligatoria`)
    if (p.notes !== undefined && typeof p.notes !== 'string') {
      errors.push(`${at}.notes: debe ser texto`)
    }

    if (p.wordleWord !== null) {
      if (typeof p.wordleWord !== 'string' || !WORD_RE.test(p.wordleWord)) {
        errors.push(`${at}.wordleWord: debe cumplir ^[A-Z]{4,12}$ o ser null`)
      } else if (words.has(p.wordleWord)) {
        errors.push(`${at}.wordleWord: duplicado (${p.wordleWord})`)
      } else {
        words.add(p.wordleWord)
        pool++
        lengths.add(p.wordleWord.length)
      }
    }
  })

  if (players.length < MINIMUMS.players) {
    errors.push(`Cobertura: se requieren al menos ${MINIMUMS.players} jugadores (hay ${players.length})`)
  }
  if (pool < MINIMUMS.wordlePool) {
    errors.push(`Cobertura: se requieren al menos ${MINIMUMS.wordlePool} palabras elegibles (hay ${pool})`)
  }
  if (lengths.size < MINIMUMS.wordLengths) {
    errors.push(
      `Cobertura: se requieren al menos ${MINIMUMS.wordLengths} largos distintos en el pozo (hay ${lengths.size})`,
    )
  }
  for (const tag of LIBERTADORES_TAGS) {
    if (perTag[tag] < 1) errors.push(`Cobertura: falta al menos un jugador con tag ${tag}`)
  }
}

/** Valida el contenido completo y devuelve { errors, stats }. */
export function validateContent(quotes, players) {
  const errors = []
  validateQuotes(quotes, errors)
  validatePlayers(players, errors)

  const authors = new Set(
    Array.isArray(quotes)
      ? quotes.filter((q) => isObject(q) && isObject(q.author) && nonEmpty(q.author.id)).map((q) => q.author.id)
      : [],
  )
  const eligible = Array.isArray(players)
    ? players.filter((p) => isObject(p) && typeof p.wordleWord === 'string' && WORD_RE.test(p.wordleWord))
    : []
  const perTag = Object.fromEntries(
    LIBERTADORES_TAGS.map((tag) => [
      tag,
      Array.isArray(players)
        ? players.filter((p) => isObject(p) && Array.isArray(p.tags) && p.tags.includes(tag)).length
        : 0,
    ]),
  )
  return {
    errors,
    stats: {
      quotes: Array.isArray(quotes) ? quotes.length : 0,
      authors: authors.size,
      players: Array.isArray(players) ? players.length : 0,
      wordlePool: eligible.length,
      wordLengths: [...new Set(eligible.map((p) => p.wordleWord.length))].sort((a, b) => a - b),
      perTag,
    },
  }
}

const isDirectRun = process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)
if (isDirectRun) {
  const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
  let quotes
  let players
  try {
    quotes = JSON.parse(readFileSync(resolve(root, 'data/quotes.json'), 'utf8'))
    players = JSON.parse(readFileSync(resolve(root, 'data/players.json'), 'utf8'))
  } catch (error) {
    console.error(`No se pudo leer data/*.json: ${error instanceof Error ? error.message : error}`)
    process.exit(1)
  }
  const { errors, stats } = validateContent(quotes, players)
  if (errors.length > 0) {
    console.error(`Contenido INVÁLIDO (${errors.length} error${errors.length === 1 ? '' : 'es'}):`)
    for (const error of errors) console.error(`  ✗ ${error}`)
    process.exit(1)
  }
  console.log(
    `Contenido OK: ${stats.quotes} frases de ${stats.authors} autores · ${stats.players} jugadores · ` +
      `pozo Wordle ${stats.wordlePool} (largos: ${stats.wordLengths.join(', ')}) · ` +
      Object.entries(stats.perTag)
        .map(([tag, n]) => `${tag}: ${n}`)
        .join(' · '),
  )
}

export { pathToFileURL }
