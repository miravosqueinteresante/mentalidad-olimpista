/**
 * Normaliza texto para el Wordle de nombres: mayúsculas, sin diacríticos
 * (Ñ→N incluida), sin espacios ni signos; solo A–Z.
 */
export function normalizeWord(input: string): string {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toUpperCase()
    .replace(/[^A-Z]/g, '')
}

export const WORD_PATTERN = /^[A-Z]{4,12}$/

export function isValidWord(word: string): boolean {
  return WORD_PATTERN.test(word)
}

export const MIN_WORD_LENGTH = 4
export const MAX_WORD_LENGTH = 12
export const MAX_ATTEMPTS = 6
export const MAX_HINTS = 2
