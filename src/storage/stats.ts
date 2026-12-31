import type { LetterState } from '../game/wordle'
import { MAX_ATTEMPTS, MAX_HINTS } from '../game/normalize'
import { KEYS, loadJSON, saveJSON } from './storage'

export type DayStatus = 'playing' | 'won' | 'lost'

export interface Progress {
  date: string
  guesses: string[]
  results: LetterState[][]
  hints: number[]
  status: DayStatus
}

export interface Stats {
  played: number
  won: number
  currentStreak: number
  maxStreak: number
  lastCompletedDate: string | null
  distribution: number[]
}

export interface Settings {
  colorblind: boolean
}

export const DEFAULT_SETTINGS: Settings = { colorblind: false }

export function emptyStats(): Stats {
  return {
    played: 0,
    won: 0,
    currentStreak: 0,
    maxStreak: 0,
    lastCompletedDate: null,
    distribution: Array.from({ length: MAX_ATTEMPTS }, () => 0),
  }
}

function isDayStatus(value: unknown): value is DayStatus {
  return value === 'playing' || value === 'won' || value === 'lost'
}

function isValidLetterState(value: unknown): value is LetterState {
  return value === 'correct' || value === 'present' || value === 'absent'
}

export function normalizeProgress(raw: unknown, date: string): Progress | null {
  if (typeof raw !== 'object' || raw === null) return null
  const p = raw as Partial<Progress>
  if (p.date !== date) return null
  if (!Array.isArray(p.guesses) || !Array.isArray(p.results) || !Array.isArray(p.hints)) return null
  if (p.guesses.some((g) => typeof g !== 'string')) return null
  if (p.results.some((row) => !Array.isArray(row) || !row.every(isValidLetterState))) return null
  if (p.hints.some((h) => !Number.isInteger(h) || h < 0)) return null
  if (!isDayStatus(p.status)) return null
  if (p.guesses.length > MAX_ATTEMPTS || p.results.length > MAX_ATTEMPTS) return null
  return {
    date,
    guesses: [...p.guesses],
    results: p.results.map((row) => [...row]),
    hints: [...new Set(p.hints)].slice(0, MAX_HINTS),
    status: p.status,
  }
}

export function loadProgress(date: string): Progress | null {
  return normalizeProgress(loadJSON<unknown>(KEYS.progress, null), date)
}

export function saveProgress(progress: Progress): void {
  saveJSON(KEYS.progress, progress)
}

export function newProgress(date: string): Progress {
  return { date, guesses: [], results: [], hints: [], status: 'playing' }
}

export function normalizeStats(raw: unknown): Stats {
  const base = emptyStats()
  if (typeof raw !== 'object' || raw === null) return base
  const s = raw as Partial<Stats>
  const int = (v: unknown) => (Number.isInteger(v) && (v as number) >= 0 ? (v as number) : 0)
  const distribution = Array.isArray(s.distribution)
    ? Array.from({ length: MAX_ATTEMPTS }, (_, i) => int(s.distribution?.[i]))
    : base.distribution
  const currentStreak = int(s.currentStreak)
  return {
    played: int(s.played),
    won: int(s.won),
    currentStreak,
    maxStreak: Math.max(int(s.maxStreak), currentStreak),
    lastCompletedDate:
      typeof s.lastCompletedDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s.lastCompletedDate)
        ? s.lastCompletedDate
        : null,
    distribution,
  }
}

export function loadStats(): Stats {
  return normalizeStats(loadJSON<unknown>(KEYS.stats, null))
}

export function saveStats(stats: Stats): void {
  saveJSON(KEYS.stats, stats)
}

function previousDate(date: string): string {
  const [y, m, d] = date.split('-').map(Number)
  const shifted = new Date(Date.UTC(y, m - 1, d) - 86_400_000)
  return [
    shifted.getUTCFullYear(),
    String(shifted.getUTCMonth() + 1).padStart(2, '0'),
    String(shifted.getUTCDate()).padStart(2, '0'),
  ].join('-')
}

/**
 * Registra una partida terminada. Es idempotente por fecha: si esa fecha ya
 * quedó registrada (lastCompletedDate === date) devuelve las mismas stats.
 * La racha continúa solo si la fecha anterior es exactamente el día previo.
 */
export function recordResult(
  stats: Stats,
  date: string,
  won: boolean,
  attempts: number,
): Stats {
  if (stats.lastCompletedDate === date) return stats
  const prev = previousDate(date)

  let currentStreak = 1
  if (stats.lastCompletedDate === prev) {
    currentStreak = stats.currentStreak + 1
  }
  if (!won) currentStreak = 0

  const distribution = [...stats.distribution]
  if (won && attempts >= 1 && attempts <= MAX_ATTEMPTS) {
    distribution[attempts - 1] = (distribution[attempts - 1] ?? 0) + 1
  }

  return {
    played: stats.played + 1,
    won: stats.won + (won ? 1 : 0),
    currentStreak,
    maxStreak: Math.max(stats.maxStreak, currentStreak),
    lastCompletedDate: date,
    distribution,
  }
}

export function winPercent(stats: Stats): number {
  if (stats.played === 0) return 0
  return Math.round((stats.won / stats.played) * 100)
}

export function loadSettings(): Settings {
  const raw = loadJSON<Partial<Settings> | null>(KEYS.settings, null)
  return { colorblind: raw?.colorblind === true }
}

export function saveSettings(settings: Settings): void {
  saveJSON(KEYS.settings, settings)
}

/** ¿El usuario ya vio el reglamento? En la primera visita se abre solo una vez. */
export function hasSeenHowTo(): boolean {
  return loadJSON<boolean>(KEYS.seenHowTo, false) === true
}

export function markHowToSeen(): void {
  saveJSON(KEYS.seenHowTo, true)
}
