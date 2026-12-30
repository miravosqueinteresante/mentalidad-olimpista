import type { LetterState } from '../game/wordle'
import type { DayStatus } from '../storage/stats'

export const APP_URL = 'https://miravosqueinteresante.github.io/mentalidad-olimpista/'
export const APK_URL =
  'https://github.com/miravosqueinteresante/mentalidad-olimpista/releases/latest/download/mentalidad-olimpista.apk'

const EMOJI: Record<LetterState, string> = {
  correct: '🟩',
  present: '🟨',
  absent: '⬜',
}

const COLORBLIND_MARK: Record<LetterState, string> = {
  correct: '✓',
  present: '~',
  absent: '×',
}

/** "2026-12-30" → "30/12/2026" */
export function dateLabelShort(date: string): string {
  const [year, month, day] = date.split('-')
  return `${day}/${month}/${year}`
}

export function gridLine(row: LetterState[], colorblind = false): string {
  return row
    .map((state) => (colorblind ? `${EMOJI[state]}${COLORBLIND_MARK[state]}` : EMOJI[state]))
    .join('')
}

export interface ResultShareInput {
  date: string
  results: LetterState[][]
  status: Exclude<DayStatus, 'playing'>
  currentStreak: number
  url?: string
  colorblind?: boolean
}

/**
 * Texto para compartir el resultado sin spoilers: solo colores (o símbolos),
 * cantidad de intentos y racha. Nunca incluye letras del jugador.
 */
export function buildResultShare({
  date,
  results,
  status,
  currentStreak,
  url = APP_URL,
  colorblind = false,
}: ResultShareInput): string {
  const lines = [`Mentalidad Olimpista · ${dateLabelShort(date)}`]
  for (const row of results) lines.push(gridLine(row, colorblind))
  const attempts = results.length
  lines.push(status === 'won' ? `${attempts}/6` : 'X/6')
  if (currentStreak > 0) lines.push(`Racha: ${currentStreak} 🔥`)
  lines.push(url)
  return lines.join('\n')
}

export interface QuoteShareInput {
  text: string
  author: string
  roleLabel: string
  url?: string
}

/** Texto para compartir la frase del día, con autoría y enlace. */
export function buildQuoteShare({
  text,
  author,
  roleLabel,
  url = APP_URL,
}: QuoteShareInput): string {
  return `“${text}”\n— ${author} (${roleLabel})\nMentalidad Olimpista · ${url}`
}
