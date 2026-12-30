import rawPlayers from '../../data/players.json'
import rawQuotes from '../../data/quotes.json'
import { isValidWord } from '../game/normalize'
import {
  PLAYER_POSITIONS,
  PLAYER_TAGS,
  QUOTE_ROLES,
  type ContentBundle,
  type Player,
  type PlayerPosition,
  type PlayerTag,
  type Quote,
  type QuoteRole,
} from './types'
import { EPOCH_DATE } from './daily'

/** Contenido compilado dentro de la web y de la APK (siempre disponible offline). */
export const BUNDLED_CONTENT: ContentBundle = {
  version: '0.1.0',
  epochDate: EPOCH_DATE,
  quotes: rawQuotes as unknown as Quote[],
  players: rawPlayers as unknown as Player[],
}

export class ContentValidationError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'ContentValidationError'
  }
}

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function isHttpUrl(value: unknown): value is string {
  if (typeof value !== 'string') return false
  try {
    const url = new URL(value)
    return url.protocol === 'http:' || url.protocol === 'https:'
  } catch {
    return false
  }
}

function nonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0
}

function validateQuoteShape(raw: unknown, index: number): void {
  const where = `quotes[${index}]`
  if (!isObject(raw)) throw new ContentValidationError(`${where} no es un objeto`)
  if (!nonEmptyString(raw.id)) throw new ContentValidationError(`${where}.id inválido`)
  if (!nonEmptyString(raw.text)) throw new ContentValidationError(`${where}.text inválido`)
  if (!nonEmptyString(raw.context)) throw new ContentValidationError(`${where}.context inválido`)
  if (raw.year !== null && !Number.isInteger(raw.year)) {
    throw new ContentValidationError(`${where}.year inválido`)
  }
  if (!nonEmptyString(raw.verifiedAt)) throw new ContentValidationError(`${where}.verifiedAt inválido`)
  const author = raw.author
  if (!isObject(author) || !nonEmptyString(author.id) || !nonEmptyString(author.name)) {
    throw new ContentValidationError(`${where}.author inválido`)
  }
  if (!QUOTE_ROLES.includes(author.role as QuoteRole)) {
    throw new ContentValidationError(`${where}.author.role inválido`)
  }
  const source = raw.source
  if (!isObject(source) || !nonEmptyString(source.outlet) || !isHttpUrl(source.url)) {
    throw new ContentValidationError(`${where}.source inválido`)
  }
}

function validatePlayerShape(raw: unknown, index: number): void {
  const where = `players[${index}]`
  if (!isObject(raw)) throw new ContentValidationError(`${where} no es un objeto`)
  if (!nonEmptyString(raw.id)) throw new ContentValidationError(`${where}.id inválido`)
  if (!nonEmptyString(raw.name)) throw new ContentValidationError(`${where}.name inválido`)
  if (!nonEmptyString(raw.knownAs)) throw new ContentValidationError(`${where}.knownAs inválido`)
  if (!nonEmptyString(raw.nationality)) throw new ContentValidationError(`${where}.nationality inválido`)
  if (!nonEmptyString(raw.verifiedAt)) throw new ContentValidationError(`${where}.verifiedAt inválido`)
  if (!PLAYER_POSITIONS.includes(raw.position as PlayerPosition)) {
    throw new ContentValidationError(`${where}.position inválido`)
  }
  if (!Number.isInteger(raw.from)) throw new ContentValidationError(`${where}.from inválido`)
  if (raw.to !== null && !Number.isInteger(raw.to)) {
    throw new ContentValidationError(`${where}.to inválido`)
  }
  if (typeof raw.to === 'number' && (raw.from as number) > raw.to) {
    throw new ContentValidationError(`${where}: from > to`)
  }
  if (!Array.isArray(raw.tags) || raw.tags.length === 0) {
    throw new ContentValidationError(`${where}.tags inválido`)
  }
  for (const tag of raw.tags) {
    if (!PLAYER_TAGS.includes(tag as PlayerTag)) {
      throw new ContentValidationError(`${where}.tags contiene un tag inválido`)
    }
  }
  if (!Array.isArray(raw.titles) || !raw.titles.every(nonEmptyString)) {
    throw new ContentValidationError(`${where}.titles inválido`)
  }
  if (!Array.isArray(raw.sources) || raw.sources.length === 0) {
    throw new ContentValidationError(`${where}.sources inválido`)
  }
  for (const source of raw.sources) {
    if (!isObject(source) || !nonEmptyString(source.outlet) || !isHttpUrl(source.url)) {
      throw new ContentValidationError(`${where}.sources contiene una fuente inválida`)
    }
  }
  if (raw.wordleWord !== null) {
    if (typeof raw.wordleWord !== 'string' || !isValidWord(raw.wordleWord)) {
      throw new ContentValidationError(`${where}.wordleWord inválido`)
    }
  }
}

export function validateBundleShape(raw: unknown): ContentBundle {
  if (!isObject(raw)) throw new ContentValidationError('El contenido no es un objeto')
  if (!nonEmptyString(raw.version)) throw new ContentValidationError('version inválida')
  if (typeof raw.epochDate !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(raw.epochDate)) {
    throw new ContentValidationError('epochDate inválido')
  }
  if (!Array.isArray(raw.quotes) || raw.quotes.length === 0) {
    throw new ContentValidationError('quotes vacío o inválido')
  }
  if (!Array.isArray(raw.players) || raw.players.length === 0) {
    throw new ContentValidationError('players vacío o inválido')
  }

  raw.quotes.forEach(validateQuoteShape)
  raw.players.forEach(validatePlayerShape)

  const ids = new Set<string>()
  for (const quote of raw.quotes) {
    if (ids.has(quote.id)) throw new ContentValidationError(`id de frase duplicado: ${quote.id}`)
    ids.add(quote.id)
  }
  const words = new Set<string>()
  for (const player of raw.players) {
    if (ids.has(player.id)) throw new ContentValidationError(`id de jugador duplicado: ${player.id}`)
    ids.add(player.id)
    if (player.wordleWord !== null) {
      if (words.has(player.wordleWord)) {
        throw new ContentValidationError(`wordleWord duplicado: ${player.wordleWord}`)
      }
      words.add(player.wordleWord)
    }
  }
  if (words.size === 0) throw new ContentValidationError('No hay palabras elegibles para el juego')

  return raw as unknown as ContentBundle
}

/** URL pública del contenido remoto (la usa la APK para refrescar sin nueva versión). */
export function remoteContentUrl(base: string = __CONTENT_BASE__): string {
  return `${base.replace(/\/?$/, '/')}content.json`
}

export interface FetchLike {
  (input: string, init?: { signal?: AbortSignal; cache?: RequestCache }): Promise<Response>
}

export async function fetchRemoteContent(
  options: { base?: string; timeoutMs?: number; fetchImpl?: FetchLike } = {},
): Promise<ContentBundle> {
  const { base = __CONTENT_BASE__, timeoutMs = 6000, fetchImpl = fetch } = options
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)
  try {
    const response = await fetchImpl(remoteContentUrl(base), {
      signal: controller.signal,
      cache: 'no-cache',
    })
    if (!response.ok) throw new ContentValidationError(`HTTP ${response.status}`)
    const data: unknown = await response.json()
    return validateBundleShape(data)
  } finally {
    clearTimeout(timer)
  }
}
