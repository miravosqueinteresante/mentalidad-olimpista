import { describe, expect, it } from 'vitest'
import { isValidWord, normalizeWord } from './normalize'
import { bestKeyStates, evaluateGuess, isWin } from './wordle'
import { hintOrder, pickHintIndex } from './hints'

describe('normalizeWord', () => {
  it('pasa a mayúsculas y quita tildes, Ñ, espacios y signos', () => {
    expect(normalizeWord('Ñandutí')).toBe('NANDUTI')
    expect(normalizeWord('  Romerito ')).toBe('ROMERITO')
    expect(normalizeWord('José Luis Chilavert')).toBe('JOSELUISCHILAVERT')
    expect(normalizeWord('cubilla-1979')).toBe('CUBILLA')
  })

  it('valida el rango de 4 a 12 letras A–Z', () => {
    expect(isValidWord('GOL')).toBe(false)
    expect(isValidWord('ROMA')).toBe(true)
    expect(isValidWord('ROMERITO')).toBe(true)
    expect(isValidWord('ABCDEFGHIJKLM')).toBe(false)
    expect(isValidWord('ROMERIT0')).toBe(false)
    expect(isValidWord('ÑANDU')).toBe(false)
  })
})

describe('evaluateGuess', () => {
  it('marca todas verdes en un acierto exacto', () => {
    expect(evaluateGuess('ROMERITO', 'ROMERITO')).toEqual(Array(8).fill('correct'))
  })

  it('marca gris una letra ausente y amarilla una presente en otra posición', () => {
    // Objetivo ROMERITO; en GRANOXXL la R y la O existen pero están corridas.
    expect(evaluateGuess('GRANOXXL', 'ROMERITO')).toEqual([
      'absent',
      'present',
      'absent',
      'absent',
      'present',
      'absent',
      'absent',
      'absent',
    ])
  })

  it('respeta las copias disponibles con letras repetidas', () => {
    // Objetivo ROMERITO: R×2, O×2, M, E, I, T. Intento RORORORO.
    expect(evaluateGuess('RORORORO', 'ROMERITO')).toEqual([
      'correct',
      'correct',
      'absent',
      'absent',
      'correct',
      'absent',
      'absent',
      'correct',
    ])
  })

  it('no da amarillas de más cuando la letra repetida ya se agotó', () => {
    // Objetivo CUBILLA: L×2, A×1 (la última A es verde). Intento LALALAL.
    expect(evaluateGuess('LALALAL', 'CUBILLA')).toEqual([
      'present',
      'present',
      'absent',
      'absent',
      'correct',
      'absent',
      'absent',
    ])
    // Objetivo ALMEIDA: A×2 (primera y última). Intento AAAAAAA.
    expect(evaluateGuess('AAAAAAA', 'ALMEIDA')).toEqual([
      'correct',
      'absent',
      'absent',
      'absent',
      'absent',
      'absent',
      'correct',
    ])
  })

  it('rechaza largos distintos', () => {
    expect(() => evaluateGuess('ROMA', 'ROMERITO')).toThrow(RangeError)
  })
})

describe('bestKeyStates', () => {
  it('conserva el mejor estado por letra: correct > present > absent', () => {
    const keys = bestKeyStates(
      ['CASA', 'AMOR'],
      [
        ['correct', 'absent', 'absent', 'absent'],
        ['present', 'absent', 'absent', 'present'],
      ],
    )
    expect(keys).toEqual({
      C: 'correct',
      A: 'present',
      S: 'absent',
      O: 'absent',
      M: 'absent',
      R: 'present',
    })
  })
})

describe('isWin', () => {
  it('es verdadero solo si la última fila es toda verde', () => {
    expect(isWin([['correct', 'correct']])).toBe(true)
    expect(isWin([['correct', 'present']])).toBe(false)
    expect(isWin([])).toBe(false)
  })
})

describe('pistas', () => {
  it('revela desde el centro hacia los bordes sin repetir', () => {
    expect(hintOrder(8)).toEqual([3, 4, 2, 5, 1, 6, 0, 7])
    expect(hintOrder(5)).toEqual([2, 3, 1, 4, 0])
    expect(hintOrder(4)).toEqual([1, 2, 0, 3])
  })

  it('devuelve null al llegar a dos pistas o si ya está todo revelado', () => {
    expect(pickHintIndex(8, [])).toBe(3)
    expect(pickHintIndex(8, [3])).toBe(4)
    expect(pickHintIndex(8, [3, 4])).toBeNull()
    expect(pickHintIndex(4, [1, 2])).toBeNull()
    expect(pickHintIndex(4, [0, 1, 2, 3], 10)).toBeNull()
  })
})
