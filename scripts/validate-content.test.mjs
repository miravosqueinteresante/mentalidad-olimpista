import { describe, expect, it } from 'vitest'
import { LIBERTADORES_TAGS, validateContent } from './validate-content.mjs'

const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'

function makeQuotes(count = 20, authors = 10) {
  return Array.from({ length: count }, (_, i) => ({
    id: `frase-${i}`,
    text: `Frase verificada número ${i} sobre la gloria del Decano.`,
    author: {
      id: `autor-${i % authors}`,
      name: `Autor ${i % authors}`,
      role: ['jugador', 'tecnico', 'dirigente'][i % 3],
      era: 'Época dorada',
    },
    context: 'Declaración en conferencia de prensa.',
    year: 1990,
    source: {
      outlet: 'Medio de prueba',
      title: `Nota ${i}`,
      url: `https://example.com/nota/${i}`,
      publishedAt: '2026-01-01',
    },
    verifiedAt: '2026-12-30',
  }))
}

function makePlayers(count = 55, eligible = 40) {
  return Array.from({ length: count }, (_, i) => {
    const word =
      i < eligible
        ? `${LETTERS[i % 26]}${LETTERS[Math.floor(i / 26) % 26]}${'X'.repeat(4 + (i % 4) - 2)}`
        : null
    return {
      id: `jugador-${i}`,
      name: `Jugador Completo ${i}`,
      knownAs: `Jugador ${i}`,
      wordleWord: word,
      position: ['arquero', 'defensor', 'mediocampista', 'delantero'][i % 4],
      nationality: 'Paraguay',
      from: 1979,
      to: 1985,
      tags: [LIBERTADORES_TAGS[i % 3]],
      titles: ['Campeón Copa Libertadores'],
      sources: [{ outlet: 'RSSSF', url: `https://example.com/plantel/${i}` }],
      verifiedAt: '2026-12-30',
    }
  })
}

function validFixture() {
  return { quotes: makeQuotes(), players: makePlayers() }
}

function errorsFor({ quotes = makeQuotes(), players = makePlayers() }) {
  return validateContent(quotes, players).errors
}

describe('validateContent', () => {
  it('acepta un contenido que cumple todas las reglas', () => {
    const { quotes, players } = validFixture()
    const { errors, stats } = validateContent(quotes, players)
    expect(errors).toEqual([])
    expect(stats).toMatchObject({ quotes: 20, authors: 10, players: 55, wordlePool: 40 })
    expect(stats.wordLengths).toEqual([4, 5, 6, 7])
    expect(stats.perTag).toEqual({
      'libertadores-1979': 19,
      'libertadores-1990': 18,
      'libertadores-2002': 18,
    })
  })

  it('rechaza frases sin fuente, con URL inválida, rol inválido o duplicadas', () => {
    const quotes = makeQuotes()
    quotes[0].source = { outlet: 'X', url: 'ftp://example.com' }
    quotes[1].author.role = 'hincha'
    quotes[2].text = quotes[3].text
    quotes[4].id = quotes[5].id
    quotes[6].verifiedAt = '30/12/2026'
    quotes[7].year = 1800
    const errors = errorsFor({ quotes })
    expect(errors.join('\n')).toMatch(/source\.url/)
    expect(errors.join('\n')).toMatch(/author\.role/)
    expect(errors.join('\n')).toMatch(/text: duplicado/)
    expect(errors.join('\n')).toMatch(/id: duplicado/)
    expect(errors.join('\n')).toMatch(/verifiedAt/)
    expect(errors.join('\n')).toMatch(/year/)
  })

  it('rechaza textos demasiado largos y mínimos de cobertura', () => {
    const quotes = makeQuotes()
    quotes[0].text = 'x'.repeat(281)
    quotes[0].context = 'y'.repeat(141)
    const errors = errorsFor({ quotes })
    expect(errors.join('\n')).toMatch(/text: supera 280/)
    expect(errors.join('\n')).toMatch(/context: supera 140/)

    const few = makeQuotes(10, 5)
    const coverage = errorsFor({ quotes: few }).join('\n')
    expect(coverage).toMatch(/al menos 20 frases/)
    expect(coverage).toMatch(/al menos 10 autores/)
  })

  it('rechaza jugadores sin fuente, con wordleWord inválido o duplicado y from > to', () => {
    const players = makePlayers()
    players[0].sources = []
    players[1].wordleWord = players[2].wordleWord
    players[3].wordleWord = 'ÑANDU'
    players[4].wordleWord = 'ABC'
    players[5].from = 1990
    players[5].to = 1980
    players[6].tags = []
    players[7].position = 'crack'
    players[8].titles = []
    const errors = errorsFor({ players }).join('\n')
    expect(errors).toMatch(/sources: al menos una fuente/)
    expect(errors).toMatch(/wordleWord: duplicado/)
    expect(errors).toMatch(/wordleWord: debe cumplir/)
    expect(errors).toMatch(/from \(1990\) > to \(1980\)/)
    expect(errors).toMatch(/tags: array no vacío/)
    expect(errors).toMatch(/position: inválido/)
    expect(errors).toMatch(/titles: un campeón/)
  })

  it('exige los mínimos del pozo y al menos un jugador por Libertadores', () => {
    // 30 palabras distintas pero todas de 4 letras: no se cumple la variedad de largos.
    const players = makePlayers(55, 30).map((p, i) => ({
      ...p,
      tags: ['libertadores-1979'],
      wordleWord: i < 30 ? `A${LETTERS[i % 26]}${LETTERS[Math.floor(i / 26)]}Z` : null,
    }))
    const errors = errorsFor({ players }).join('\n')
    expect(errors).toMatch(/al menos 40 palabras elegibles/)
    expect(errors).toMatch(/al menos 4 largos distintos/)
    expect(errors).toMatch(/falta al menos un jugador con tag libertadores-1990/)
    expect(errors).toMatch(/falta al menos un jugador con tag libertadores-2002/)
  })

  it('valida releaseDay: índice, duplicados y días futuros', () => {
    const quotes = makeQuotes()
    const ok = quotes.map((q) => ({ ...q }))
    ok.push({ ...makeQuotes(1)[0], id: 'frase-futura', text: 'Frase futura distinta.', releaseDay: 30 })
    expect(errorsFor({ quotes: ok })).toEqual([])

    const beforeIndex = makeQuotes()
    beforeIndex[5].releaseDay = 3
    expect(errorsFor({ quotes: beforeIndex }).join('\n')).toMatch(/releaseDay: debe ser ≥ índice/)

    const duplicated = makeQuotes()
    duplicated[5].releaseDay = 6
    expect(errorsFor({ quotes: duplicated }).join('\n')).toMatch(/día 6 ya ocupado/)

    const appendedOk = makeQuotes()
    appendedOk.push({ ...makeQuotes(1)[0], id: 'frase-20', text: 'Frase veinte distinta.', releaseDay: 25 })
    expect(errorsFor({ quotes: appendedOk })).toEqual([])

    const appendedTooEarly = makeQuotes()
    appendedTooEarly.push({ ...makeQuotes(1)[0], id: 'frase-20', text: 'Frase veinte distinta.', releaseDay: 19 })
    expect(errorsFor({ quotes: appendedTooEarly }).join('\n')).toMatch(/releaseDay: debe ser ≥ índice \(20\)/)
  })

  it('para jugadores usa el índice dentro del pozo elegible', () => {
    // Primer jugador no elegible: el índice del pozo del segundo es 0.
    const players = makePlayers()
    players[0].wordleWord = null
    players[54].wordleWord = 'ZZZZ'
    players[1].releaseDay = 0
    expect(errorsFor({ players })).toEqual([])

    players[1].releaseDay = 10 // choca con el jugador que ocupa el poolIndex 10
    expect(errorsFor({ players }).join('\n')).toMatch(/día 10 ya ocupado/)
  })
})
