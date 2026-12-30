import { beforeEach, describe, expect, it, vi } from 'vitest'
import {
  emptyStats,
  loadProgress,
  loadSettings,
  loadStats,
  newProgress,
  normalizeProgress,
  normalizeStats,
  recordResult,
  saveProgress,
  saveSettings,
  saveStats,
  winPercent,
} from './stats'
import { STORAGE_PREFIX, loadJSON, saveJSON } from './storage'

beforeEach(() => {
  localStorage.clear()
})

describe('storage seguro', () => {
  it('guarda y carga JSON con el prefijo mo.v1.', () => {
    saveJSON('prueba', { a: 1 })
    expect(localStorage.getItem(`${STORAGE_PREFIX}prueba`)).toBe('{"a":1}')
    expect(loadJSON('prueba', null)).toEqual({ a: 1 })
  })

  it('cae al fallback si el JSON está corrupto', () => {
    localStorage.setItem(`${STORAGE_PREFIX}roto`, '{no es json')
    expect(loadJSON('roto', { ok: true })).toEqual({ ok: true })
  })

  it('sigue funcionando en memoria si localStorage tira error', () => {
    const spy = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('QuotaExceededError')
    })
    try {
      expect(() => saveJSON('memoria', 42)).not.toThrow()
      expect(loadJSON('memoria', null)).toBe(42)
    } finally {
      spy.mockRestore()
    }
    // El fallback en memoria no contamina localStorage cuando vuelve a estar disponible.
    expect(localStorage.getItem(`${STORAGE_PREFIX}memoria`)).toBeNull()
  })
})

describe('progreso del día', () => {
  it('carga solo el progreso de la fecha pedida', () => {
    const progress = { ...newProgress('2027-01-01'), guesses: ['ROMA'], status: 'playing' as const }
    saveProgress(progress)
    expect(loadProgress('2027-01-01')?.guesses).toEqual(['ROMA'])
    expect(loadProgress('2027-01-02')).toBeNull()
  })

  it('rechaza progreso corrupto o con estados inválidos', () => {
    expect(normalizeProgress(null, '2027-01-01')).toBeNull()
    expect(normalizeProgress({ date: '2027-01-01', guesses: 'x' }, '2027-01-01')).toBeNull()
    expect(
      normalizeProgress(
        { date: '2027-01-01', guesses: ['ROMA'], results: [['raro']], hints: [], status: 'playing' },
        '2027-01-01',
      ),
    ).toBeNull()
    expect(
      normalizeProgress(
        { date: '2027-01-01', guesses: ['ROMA'], results: [], hints: [0, 0, 1, 2], status: 'playing' },
        '2027-01-01',
      )?.hints,
    ).toEqual([0, 1])
  })
})

describe('estadísticas y rachas', () => {
  it('registra una victoria y es idempotente para la misma fecha', () => {
    let stats = emptyStats()
    stats = recordResult(stats, '2027-01-01', true, 3)
    expect(stats).toMatchObject({ played: 1, won: 1, currentStreak: 1, maxStreak: 1 })
    expect(stats.distribution).toEqual([0, 0, 1, 0, 0, 0])
    expect(recordResult(stats, '2027-01-01', true, 3)).toBe(stats)
  })

  it('continúa la racha con el día siguiente y la corta con un hueco o una derrota', () => {
    let stats = emptyStats()
    stats = recordResult(stats, '2027-01-01', true, 2)
    stats = recordResult(stats, '2027-01-02', true, 4)
    expect(stats.currentStreak).toBe(2)
    expect(stats.maxStreak).toBe(2)

    // Hueco: 3 de enero no se jugó; el 4 se juega y la racha arranca de nuevo.
    stats = recordResult(stats, '2027-01-04', true, 1)
    expect(stats.currentStreak).toBe(1)
    expect(stats.maxStreak).toBe(2)

    // Derrota: corta la racha actual, conserva el máximo y suma jugada.
    stats = recordResult(stats, '2027-01-05', false, 6)
    expect(stats).toMatchObject({ played: 4, won: 3, currentStreak: 0, maxStreak: 2 })
    expect(stats.distribution).toEqual([1, 1, 0, 1, 0, 0])
  })

  it('cruza fin de mes y fin de año correctamente', () => {
    let stats = recordResult(emptyStats(), '2027-01-31', true, 1)
    stats = recordResult(stats, '2027-02-01', true, 2)
    expect(stats.currentStreak).toBe(2)
    let year = recordResult(emptyStats(), '2026-12-31', true, 1)
    year = recordResult(year, '2027-01-01', true, 1)
    expect(year.currentStreak).toBe(2)
  })

  it('calcula el porcentaje de victorias y normaliza stats corruptas', () => {
    expect(winPercent(emptyStats())).toBe(0)
    expect(winPercent({ ...emptyStats(), played: 3, won: 2 })).toBe(67)
    const fixed = normalizeStats({ played: 'x', distribution: 'mal', currentStreak: -2 })
    expect(fixed).toEqual(emptyStats())
  })

  it('persiste y recupera stats del almacenamiento', () => {
    const stats = recordResult(emptyStats(), '2027-01-01', true, 5)
    saveStats(stats)
    expect(loadStats()).toEqual(stats)
  })
})

describe('ajustes', () => {
  it('modo daltónico por defecto en false y persiste al cambiarlo', () => {
    expect(loadSettings()).toEqual({ colorblind: false })
    saveSettings({ colorblind: true })
    expect(loadSettings()).toEqual({ colorblind: true })
  })
})
