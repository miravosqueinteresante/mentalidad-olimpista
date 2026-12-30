import { describe, expect, it } from 'vitest'
import { buildQuoteShare, buildResultShare, dateLabelShort, gridLine } from './share'

describe('compartir', () => {
  it('formatea la fecha corta', () => {
    expect(dateLabelShort('2026-12-30')).toBe('30/12/2026')
  })

  it('arma la grilla con colores o con símbolos daltónicos', () => {
    expect(gridLine(['correct', 'present', 'absent'])).toBe('🟩🟨⬜')
    expect(gridLine(['correct', 'present', 'absent'], true)).toBe('🟩✓🟨~⬜×')
  })

  it('comparte una victoria con intentos y racha, sin revelar letras', () => {
    const text = buildResultShare({
      date: '2026-12-30',
      results: [
        ['absent', 'present', 'absent', 'absent'],
        ['correct', 'correct', 'correct', 'correct'],
      ],
      status: 'won',
      currentStreak: 3,
      url: 'https://ejemplo.test/',
    })
    expect(text).toBe(
      [
        'Mentalidad Olimpista · 30/12/2026',
        '⬜🟨⬜⬜',
        '🟩🟩🟩🟩',
        '2/6',
        'Racha: 3 🔥',
        'https://ejemplo.test/',
      ].join('\n'),
    )
    expect(text).not.toContain('ROMERITO')
  })

  it('comparte una derrota como X/6 y omite la racha si es cero', () => {
    const text = buildResultShare({
      date: '2027-01-01',
      results: [Array(5).fill('absent')],
      status: 'lost',
      currentStreak: 0,
      url: 'https://ejemplo.test/',
    })
    expect(text).toContain('X/6')
    expect(text).not.toContain('Racha')
  })

  it('arma el texto de la frase con autor, rol y enlace', () => {
    const text = buildQuoteShare({
      text: 'La gloria no tiene precio',
      author: 'Osvaldo Domínguez Dibb',
      roleLabel: 'Dirigente',
      url: 'https://ejemplo.test/',
    })
    expect(text).toBe(
      '“La gloria no tiene precio”\n— Osvaldo Domínguez Dibb (Dirigente)\nMentalidad Olimpista · https://ejemplo.test/',
    )
  })
})
