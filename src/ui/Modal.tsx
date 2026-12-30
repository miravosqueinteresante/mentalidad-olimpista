import type { ComponentChildren, RefObject } from 'preact'
import { useEffect, useRef } from 'preact/hooks'
import { IconClose } from './icons'

interface ModalProps {
  open: boolean
  eyebrow: string
  title: string
  onClose: () => void
  /** Al cerrar, devuelve el foco acá (p. ej. a la sección del juego) en vez de al botón que lo abrió. */
  returnFocusTo?: RefObject<HTMLElement>
  children: ComponentChildren
}

export function Modal({ open, eyebrow, title, onClose, returnFocusTo, children }: ModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const onCloseRef = useRef(onClose)
  onCloseRef.current = onClose

  useEffect(() => {
    if (!open) return
    const previous = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    document.body.classList.add('modal-open')
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onCloseRef.current()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.classList.remove('modal-open')
      if (returnFocusTo?.current) returnFocusTo.current.focus({ preventScroll: true })
      else previous?.focus?.()
    }
  }, [open, returnFocusTo])

  if (!open) return null

  return (
    <div
      class="modal"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        class="modal__panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        data-testid="modal"
      >
        <header class="modal__head">
          <div>
            <span class="eyebrow eyebrow--gold">{eyebrow}</span>
            <h2 id="modal-title" class="modal__title">
              {title}
            </h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            class="icon-btn"
            aria-label="Cerrar"
            onClick={onClose}
          >
            <IconClose />
          </button>
        </header>
        <div class="modal__body">{children}</div>
      </div>
    </div>
  )
}
