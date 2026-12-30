import { isValidWord } from '../game/normalize'
import type { ContentBundle, Player, Quote } from './types'

export const TIME_ZONE = 'America/Asuncion'
export const EPOCH_DATE = '2027-01-01'

const DAY_MS = 86_400_000
const DATE_RE = /^(\d{4})-(\d{2})-(\d{2})$/

export function mod(n: number, m: number): number {
  return ((n % m) + m) % m
}

function parseDateParts(date: string): [number, number, number] {
  const match = DATE_RE.exec(date)
  if (!match) throw new RangeError(`Fecha inválida (se esperaba YYYY-MM-DD): ${date}`)
  const year = Number(match[1])
  const month = Number(match[2])
  const day = Number(match[3])
  const probe = new Date(Date.UTC(year, month - 1, day))
  if (
    probe.getUTCFullYear() !== year ||
    probe.getUTCMonth() !== month - 1 ||
    probe.getUTCDate() !== day
  ) {
    throw new RangeError(`Fecha inexistente: ${date}`)
  }
  return [year, month, day]
}

function dateToUtcMs(date: string): number {
  const [year, month, day] = parseDateParts(date)
  return Date.UTC(year, month - 1, day)
}

/** Fecha calendario YYYY-MM-DD en la zona horaria de Paraguay. */
export function paraguayDateString(now: Date = new Date(), timeZone: string = TIME_ZONE): string {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(now)

  const get = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value ?? ''
  return `${get('year')}-${get('month')}-${get('day')}`
}

/** Días calendario transcurridos desde el epoch (puede ser negativo). */
export function dayIndexForDate(date: string, epochDate: string = EPOCH_DATE): number {
  return Math.round((dateToUtcMs(date) - dateToUtcMs(epochDate)) / DAY_MS)
}

/** Fecha calendario YYYY-MM-DD desplazada N días. */
export function shiftDate(date: string, days: number): string {
  const shifted = new Date(dateToUtcMs(date) + days * DAY_MS)
  const y = shifted.getUTCFullYear()
  const m = String(shifted.getUTCMonth() + 1).padStart(2, '0')
  const d = String(shifted.getUTCDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

/** Etiqueta larga en español, p. ej. "Miércoles 30 de diciembre de 2026". */
export function dateLabelEs(date: string): string {
  const [year, month, day] = parseDateParts(date)
  // Mediodía UTC: en Paraguay (UTC−3) sigue siendo el mismo día calendario.
  const midday = new Date(Date.UTC(year, month - 1, day, 12))
  const label = new Intl.DateTimeFormat('es-PY', {
    timeZone: TIME_ZONE,
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(midday)
  return label.charAt(0).toUpperCase() + label.slice(1)
}

export interface Schedulable {
  /**
   * Día (desde el epoch) en que la entrada entra en circulación. Si falta, se
   * usa su índice en el archivo: el lote de lanzamiento ocupa los días
   * 0..N−1 en orden. Al agregar contenido después del lanzamiento hay que
   * fijar `releaseDay` en un día futuro (≥ índice y > día actual) para no
   * alterar ningún día ya publicado.
   */
  releaseDay?: number
}

export function releaseDayOf(item: Schedulable, index: number): number {
  return Number.isInteger(item.releaseDay) ? (item.releaseDay as number) : index
}

/** Hash determinista de 32 bits para el ciclo una vez agotada la cola inicial. */
export function daySeed(dayIndex: number): number {
  let x = (dayIndex + 0x9e3779b9) | 0
  x ^= x >>> 16
  x = Math.imul(x, 0x7feb352d)
  x ^= x >>> 15
  x = Math.imul(x, 0x846ca68b)
  x ^= x >>> 16
  return x >>> 0
}

/**
 * Elección diaria estable y append-only:
 * 1. Si hay una entrada programada exactamente para `dayIndex` (releaseDay),
 *    sale esa.
 * 2. Si no, se elige de forma determinista entre las entradas ya elegibles
 *    (releaseDay ≤ dayIndex), de modo que agregar contenido con releaseDay
 *    futuro nunca cambia un día pasado ni el actual.
 * 3. Antes del epoch (dayIndex negativo) se usa el ciclo simple.
 */
export function pickDaily<T extends Schedulable>(
  pool: readonly T[],
  dayIndex: number,
  dayKey: number = dayIndex,
): T {
  if (pool.length === 0) throw new RangeError('El pozo diario está vacío')
  if (dayIndex < 0) return pool[mod(dayIndex, pool.length)]

  for (let i = 0; i < pool.length; i++) {
    if (releaseDayOf(pool[i], i) === dayIndex) return pool[i]
  }

  const eligible = pool.filter((item, index) => releaseDayOf(item, index) <= dayIndex)
  if (eligible.length === 0) return pool[mod(dayIndex, pool.length)]
  return eligible[daySeed(dayKey) % eligible.length]
}

export function getWordlePool(players: readonly Player[]): Player[] {
  return players.filter((p) => typeof p.wordleWord === 'string' && isValidWord(p.wordleWord))
}

export interface DailySelection {
  date: string
  dayIndex: number
  dateLabel: string
  quote: Quote
  quoteIndex: number
  player: Player
  playerIndex: number
}

export function selectDailyForDate(
  content: Pick<ContentBundle, 'quotes' | 'players' | 'epochDate'>,
  date: string,
): DailySelection {
  const epochDate = content.epochDate || EPOCH_DATE
  const dayIndex = dayIndexForDate(date, epochDate)
  const pool = getWordlePool(content.players)

  const quote = pickDaily(content.quotes, dayIndex)
  const quoteIndex = content.quotes.indexOf(quote)
  // Clave separada para que frase y jugador no queden correlacionados en el ciclo.
  const player = pickDaily(pool, dayIndex, dayIndex + 0x9e3779b9)
  const playerIndex = pool.indexOf(player)

  return {
    date,
    dayIndex,
    dateLabel: dateLabelEs(date),
    quote,
    quoteIndex,
    player,
    playerIndex,
  }
}

export function selectDaily(
  content: Pick<ContentBundle, 'quotes' | 'players' | 'epochDate'>,
  now: Date = new Date(),
): DailySelection {
  return selectDailyForDate(content, paraguayDateString(now))
}
