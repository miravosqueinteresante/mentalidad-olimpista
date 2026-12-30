import { describe, expect, it } from 'vitest'
import {
  EPOCH_DATE,
  dateLabelEs,
  dayIndexForDate,
  daySeed,
  getWordlePool,
  mod,
  paraguayDateString,
  pickDaily,
  selectDaily,
  shiftDate,
} from './daily'
import type { ContentBundle, Player, Quote } from './types'

function quote(id: string, releaseDay?: number): Quote {
  return {
    id,
    text: `Frase ${id}`,
    author: { id: 'autor', name: 'Autor', role: 'dirigente' },
    context: 'Contexto',
    year: 1990,
    source: { outlet: 'Medio', url: 'https://example.com/nota' },
    verifiedAt: '2026-12-30',
    ...(releaseDay !== undefined ? { releaseDay } : {}),
  }
}

function player(id: string, wordleWord: string | null, releaseDay?: number): Player {
  return {
    id,
    name: `Nombre ${id}`,
    knownAs: id,
    wordleWord,
    position: 'delantero',
    nationality: 'Paraguay',
    from: 1990,
    to: 1995,
    tags: ['libertadores-1990'],
    titles: ['Campeón Libertadores 1990'],
    sources: [{ outlet: 'Medio', url: 'https://example.com/jugador' }],
    verifiedAt: '2026-12-30',
    ...(releaseDay !== undefined ? { releaseDay } : {}),
  }
}

describe('fecha local de Paraguay', () => {
  it('cambia de día a medianoche de Asunción (03:00 UTC)', () => {
    expect(paraguayDateString(new Date('2026-12-30T02:59:59Z'))).toBe('2026-12-29')
    expect(paraguayDateString(new Date('2026-12-30T03:00:00Z'))).toBe('2026-12-30')
  })

  it('calcula dayIndex relativo al epoch', () => {
    expect(EPOCH_DATE).toBe('2027-01-01')
    expect(dayIndexForDate('2027-01-01')).toBe(0)
    expect(dayIndexForDate('2026-12-31')).toBe(-1)
    expect(dayIndexForDate('2027-01-31')).toBe(30)
    expect(dayIndexForDate('2027-03-01')).toBe(59)
    expect(shiftDate('2027-01-01', -1)).toBe('2026-12-31')
    expect(() => dayIndexForDate('2027-02-30')).toThrow(RangeError)
  })

  it('mod siempre es no negativo', () => {
    expect(mod(-1, 10)).toBe(9)
    expect(mod(12, 5)).toBe(2)
  })

  it('arma la etiqueta larga en español', () => {
    const label = dateLabelEs('2026-12-30')
    expect(label.toLowerCase()).toContain('miércoles')
    expect(label).toContain('30')
    expect(label.toLowerCase()).toContain('diciembre')
    expect(label).toContain('2026')
  })
})

describe('pickDaily: cola inicial y append-only', () => {
  const pool = [quote('a'), quote('b'), quote('c')]

  it('sirve la cola en orden durante los primeros N días', () => {
    expect(pickDaily(pool, 0).id).toBe('a')
    expect(pickDaily(pool, 1).id).toBe('b')
    expect(pickDaily(pool, 2).id).toBe('c')
  })

  it('después de la cola elige de forma determinista entre los elegibles', () => {
    const first = pickDaily(pool, 45)
    expect(pickDaily(pool, 45)).toBe(first)
    expect(pool).toContain(first)
    expect(daySeed(45)).toBe(daySeed(45))
    expect(daySeed(45)).not.toBe(daySeed(46))
  })

  it('agregar al final con releaseDay futuro no cambia días pasados ni el actual', () => {
    const day = 45
    const before = pickDaily(pool, day).id
    const past = Array.from({ length: day + 1 }, (_, d) => pickDaily(pool, d).id)

    const grown = [...pool, quote('d', 50), quote('e', 51)]
    expect(pickDaily(grown, day).id).toBe(before)
    for (let d = 0; d <= day; d++) {
      expect(pickDaily(grown, d).id).toBe(past[d])
    }
    // El contenido nuevo aparece recién en su día programado.
    expect(pickDaily(grown, 50).id).toBe('d')
    expect(pickDaily(grown, 51).id).toBe('e')
  })

  it('un releaseDay explícito gana en su día', () => {
    const grown = [...pool, quote('d', 42)]
    expect(pickDaily(grown, 42).id).toBe('d')
  })

  it('tolera días anteriores al epoch sin romper', () => {
    expect(pool).toContain(pickDaily(pool, -1))
  })
})

describe('getWordlePool y selectDaily', () => {
  const content: ContentBundle = {
    version: '0.1.0',
    epochDate: '2027-01-01',
    quotes: [quote('q0'), quote('q1'), quote('q2')],
    players: [
      player('p0', 'ROMERITO'),
      player('p1', null),
      player('p2', 'CHILAVERT'),
      player('p3', 'GAMARRA'),
    ],
  }

  it('excluye del pozo a jugadores sin wordleWord válido', () => {
    expect(getWordlePool(content.players).map((p) => p.wordleWord)).toEqual([
      'ROMERITO',
      'CHILAVERT',
      'GAMARRA',
    ])
  })

  it('elige frase y jugador según el día de Paraguay', () => {
    const selection = selectDaily(content, new Date('2027-01-02T12:00:00Z'))
    expect(selection.date).toBe('2027-01-02')
    expect(selection.dayIndex).toBe(1)
    expect(selection.quote.id).toBe('q1')
    expect(selection.player.wordleWord).toBe('CHILAVERT')
    expect(selection.playerIndex).toBe(1)
  })

  it('antes del epoch también elige de forma estable', () => {
    const selection = selectDaily(content, new Date('2026-12-31T12:00:00Z'))
    expect(selection.dayIndex).toBe(-1)
    expect(selection.quote.id).toBe('q2')
    expect(selection.player.wordleWord).toBe('GAMARRA')
  })
})
