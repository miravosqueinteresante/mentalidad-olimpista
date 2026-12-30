import type { DayStatus } from '../storage/stats'
import type { LetterState } from '../game/wordle'
import type { JSX } from 'preact'
import { MAX_ATTEMPTS } from '../game/normalize'

interface GameBoardProps {
  target: string
  guesses: string[]
  results: LetterState[][]
  current: string
  hints: number[]
  status: DayStatus
  shake: boolean
  colorblind: boolean
}

const STATE_WORD: Record<LetterState, string> = {
  correct: 'verde, en la posición correcta',
  present: 'amarilla, en otra posición',
  absent: 'gris, no está o ya no quedan copias',
}

const COLORBLIND_MARK: Record<LetterState, string> = {
  correct: '✓',
  present: '~',
  absent: '×',
}

function tileAriaLabel(letter: string, state: LetterState | undefined): string {
  if (!letter) return 'Vacía'
  if (!state) return `Letra ${letter}`
  return `${letter}: ${STATE_WORD[state]}`
}

export function GameBoard({
  target,
  guesses,
  results,
  current,
  hints,
  status,
  shake,
  colorblind,
}: GameBoardProps) {
  const columns = target.length
  const rowStyle: JSX.CSSProperties = {
    gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
  }

  return (
    <div class="board-wrap">
      {hints.length > 0 && (
        <div class="hint-strip" aria-live="polite" data-testid="hint-strip">
          <span class="hint-strip__label">Letras reveladas</span>
          <span class="hint-strip__chips">
            {[...hints]
              .sort((a, b) => a - b)
              .map((index) => (
                <span class="hint-chip" key={index}>
                  <span class="hint-chip__pos">{index + 1}ª</span>
                  <strong class="hint-chip__letter">{target[index]}</strong>
                </span>
              ))}
          </span>
        </div>
      )}

      <div
        class="board"
        role="grid"
        aria-label={`Grilla del jugador del día: ${columns} letras, ${MAX_ATTEMPTS} intentos`}
        aria-rowcount={MAX_ATTEMPTS}
        aria-colcount={columns}
        data-testid="board"
        data-length={columns}
        data-status={status}
      >
        {Array.from({ length: MAX_ATTEMPTS }, (_, rowIndex) => {
          const isSubmitted = rowIndex < guesses.length
          const isCurrent = rowIndex === guesses.length && status === 'playing'
          const letters = isSubmitted
            ? guesses[rowIndex]
            : isCurrent
              ? current.padEnd(columns, ' ').slice(0, columns).split('')
              : Array.from({ length: columns }, () => ' ')
          const states = isSubmitted ? results[rowIndex] : undefined

          const rowClass = [
            'board__row',
            isSubmitted ? 'board__row--submitted' : '',
            isCurrent ? 'board__row--current' : '',
            isCurrent && shake ? 'board__row--shake' : '',
          ]
            .filter(Boolean)
            .join(' ')

          return (
            <div
              key={rowIndex}
              class={rowClass}
              style={rowStyle}
              role="row"
              aria-label={`Intento ${rowIndex + 1} de ${MAX_ATTEMPTS}`}
              data-row={rowIndex}
            >
              {Array.from({ length: columns }, (_, colIndex) => {
                const letter = letters[colIndex] ?? ' '
                const state = states?.[colIndex]
                const filled = letter !== ' '
                const tileClass = [
                  'tile',
                  filled ? 'tile--filled' : '',
                  state ? `tile--${state}` : '',
                ]
                  .filter(Boolean)
                  .join(' ')
                return (
                  <div
                    key={colIndex}
                    class={tileClass}
                    role="gridcell"
                    aria-label={tileAriaLabel(filled ? letter : '', state)}
                    data-state={state ?? 'empty'}
                    data-letter={filled ? letter : ''}
                  >
                    <span class="tile__letter">{filled ? letter : ''}</span>
                    {colorblind && state && (
                      <span class="tile__mark" aria-hidden="true">
                        {COLORBLIND_MARK[state]}
                      </span>
                    )}
                  </div>
                )
              })}
            </div>
          )
        })}
      </div>
    </div>
  )
}
