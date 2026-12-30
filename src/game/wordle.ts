export type LetterState = 'correct' | 'present' | 'absent'

const RANK: Record<LetterState, number> = { absent: 0, present: 1, correct: 2 }

/**
 * Evalúa un intento contra el objetivo con las reglas de Wordle para letras
 * repetidas: primero se marcan los verdes y se descuentan del objetivo; luego
 * los amarillos solo si queda una copia disponible en el objetivo.
 */
export function evaluateGuess(guess: string, target: string): LetterState[] {
  if (guess.length !== target.length) {
    throw new RangeError('El intento y el objetivo deben tener el mismo largo')
  }

  const result: LetterState[] = Array.from({ length: guess.length }, () => 'absent')
  const remaining = new Map<string, number>()

  for (let i = 0; i < guess.length; i++) {
    if (guess[i] === target[i]) {
      result[i] = 'correct'
    } else {
      remaining.set(target[i], (remaining.get(target[i]) ?? 0) + 1)
    }
  }

  for (let i = 0; i < guess.length; i++) {
    if (result[i] === 'correct') continue
    const available = remaining.get(guess[i]) ?? 0
    if (available > 0) {
      result[i] = 'present'
      remaining.set(guess[i], available - 1)
    }
  }

  return result
}

/**
 * Mejor estado conocido de cada letra tecleada: correct > present > absent.
 * Las letras nunca usadas no aparecen en el mapa.
 */
export function bestKeyStates(
  guesses: string[],
  results: LetterState[][],
): Record<string, LetterState> {
  const keys: Record<string, LetterState> = {}
  for (let g = 0; g < guesses.length; g++) {
    const guess = guesses[g]
    const row = results[g]
    if (!row) continue
    for (let i = 0; i < guess.length; i++) {
      const letter = guess[i]
      const state = row[i]
      if (!state) continue
      const current = keys[letter]
      if (!current || RANK[state] > RANK[current]) {
        keys[letter] = state
      }
    }
  }
  return keys
}

export function isWin(results: LetterState[][]): boolean {
  const last = results[results.length - 1]
  return Boolean(last && last.length > 0 && last.every((s) => s === 'correct'))
}
