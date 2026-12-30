import type { JSX } from 'preact'
import type { LetterState } from '../game/wordle'
import { IconBackspace } from './icons'

interface KeyboardProps {
  keyStates: Record<string, LetterState>
  onKey: (key: string) => void
  disabled: boolean
  colorblind: boolean
  /** La fila actual ya tiene todas las letras: resalta ENTER para enviar. */
  ready: boolean
}

const ROWS: string[][] = [
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
  ['ENTER', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', 'BACKSPACE'],
]

const STATE_LABEL: Record<LetterState, string> = {
  correct: 'verde',
  present: 'amarilla',
  absent: 'gris',
}

const COLORBLIND_MARK: Record<LetterState, string> = {
  correct: '✓',
  present: '~',
  absent: '×',
}

export const KEYBOARD_KEYS = ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P', 'A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', 'Z', 'X', 'C', 'V', 'B', 'N', 'M']

export function Keyboard({ keyStates, onKey, disabled, colorblind, ready }: KeyboardProps) {
  const preventFocusSteal = (event: JSX.TargetedMouseEvent<HTMLButtonElement>) => {
    // Evita que el botón se quede con el foco y permite seguir escribiendo con
    // el teclado físico (Enter/Backspace/letras) sin dobles disparos.
    event.preventDefault()
  }

  return (
    <div class="keyboard" role="group" aria-label="Teclado en pantalla" data-testid="keyboard">
      {ROWS.map((row, rowIndex) => (
        <div class="keyboard__row" key={rowIndex}>
          {row.map((key) => {
            const isEnter = key === 'ENTER'
            const isBackspace = key === 'BACKSPACE'
            const state = !isEnter && !isBackspace ? keyStates[key] : undefined
            const classes = [
              'key',
              isEnter ? 'key--enter' : '',
              isEnter && ready && !disabled ? 'key--ready' : '',
              isBackspace ? 'key--backspace' : '',
              state ? `key--${state}` : '',
            ]
              .filter(Boolean)
              .join(' ')
            const ariaLabel = isEnter
              ? 'Enviar intento'
              : isBackspace
                ? 'Borrar letra'
                : `Tecla ${key}${state ? `, ${STATE_LABEL[state]}` : ''}`

            return (
              <button
                key={key}
                type="button"
                class={classes}
                data-key={key}
                aria-label={ariaLabel}
                disabled={disabled}
                onMouseDown={preventFocusSteal}
                onClick={() => onKey(key)}
              >
                {isEnter ? (
                  <span class="key__enter-label">Enter</span>
                ) : isBackspace ? (
                  <IconBackspace size={20} />
                ) : (
                  <>
                    <span class="key__letter">{key}</span>
                    {colorblind && state && (
                      <span class="key__mark" aria-hidden="true">
                        {COLORBLIND_MARK[state]}
                      </span>
                    )}
                  </>
                )}
              </button>
            )
          })}
        </div>
      ))}
    </div>
  )
}
