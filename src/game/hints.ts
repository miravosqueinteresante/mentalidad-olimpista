import { MAX_HINTS } from './normalize'

/**
 * Orden de posiciones para revelar letras: desde el centro hacia los bordes.
 * Para "ROMERITO" (8) → [3, 4, 2, 5, 1, 6, 0, 7].
 */
export function hintOrder(length: number): number[] {
  const order: number[] = []
  const left = Math.floor((length - 1) / 2)
  const right = left + 1
  let l = left
  let r = right
  while (l >= 0 || r < length) {
    if (l >= 0 && l < length) order.push(l)
    if (r < length) order.push(r)
    l--
    r++
  }
  return order
}

/**
 * Devuelve el índice de la próxima letra a revelar (sin repetir y con tope de
 * pistas), o null si ya no quedan pistas disponibles.
 */
export function pickHintIndex(
  length: number,
  revealed: number[],
  maxHints = MAX_HINTS,
): number | null {
  if (revealed.length >= maxHints) return null
  const shown = new Set(revealed)
  for (const index of hintOrder(length)) {
    if (!shown.has(index)) return index
  }
  return null
}
