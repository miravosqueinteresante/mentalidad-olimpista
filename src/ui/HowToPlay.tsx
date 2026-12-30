import type { RefObject } from 'preact'
import { Modal } from './Modal'

interface HowToPlayProps {
  open: boolean
  onClose: () => void
  onOpenStats: () => void
  returnFocusTo?: RefObject<HTMLElement>
}

export function HowToPlay({ open, onClose, onOpenStats, returnFocusTo }: HowToPlayProps) {
  return (
    <Modal
      open={open}
      eyebrow="Reglamento"
      title="Cómo jugar"
      onClose={onClose}
      returnFocusTo={returnFocusTo}
    >
      <div class="prose">
        <p>
          Cada día hay un jugador que pasó por <strong>Olimpia</strong>. Adiviná su nombre de
          fútbol, letra por letra, en <strong>seis intentos</strong>.
        </p>

        <div class="example" aria-label="Ejemplo de colores">
          <span class="tile tile--correct example__tile">G</span>
          <span class="tile tile--present example__tile">O</span>
          <span class="tile tile--absent example__tile">L</span>
        </div>

        <ul class="rules">
          <li>
            <span class="dot dot--correct" aria-hidden="true" />
            <span>
              <strong>Verde:</strong> la letra está en el nombre y en la posición correcta.
            </span>
          </li>
          <li>
            <span class="dot dot--present" aria-hidden="true" />
            <span>
              <strong>Amarilla:</strong> la letra está en el nombre, pero en otra posición.
            </span>
          </li>
          <li>
            <span class="dot dot--absent" aria-hidden="true" />
            <span>
              <strong>Gris:</strong> la letra no está, o ya no quedan más copias de esa letra.
            </span>
          </li>
        </ul>

        <h3 class="prose__subtitle">Pistas y ayudas</h3>
        <ul class="bullets">
          <li>
            Los chips de <strong>puesto, época y títulos</strong> están siempre a la vista.
          </li>
          <li>
            El botón <strong>Pista</strong> revela hasta <strong>2 letras</strong> del nombre y no
            gasta intentos.
          </li>
          <li>
            La grilla tiene el largo exacto del nombre. Se acepta cualquier combinación de letras:
            no hay diccionario.
          </li>
          <li>
            Cuando la fila se completa, se ilumina <strong>Enter</strong>: tocalo (o usá la tecla
            Enter del teclado físico) para enviar el intento y ver los colores.
          </li>
          <li>
            Sin tildes ni Ñ: si el nombre lleva, se escribe con la letra simple (Ñ → N).
          </li>
        </ul>

        <h3 class="prose__subtitle">Una partida por día</h3>
        <p>
          El día cambia a la medianoche de Paraguay y la partida queda guardada en este
          dispositivo. Las estadísticas y la racha también son locales.
        </p>
        <p class="prose__note">
          Todas las frases y fichas de jugadores tienen fuente verificable. Podés revisarlas en
          «Fuentes».
        </p>

        <div class="modal__actions">
          <button
            type="button"
            class="btn btn--ghost"
            onClick={() => {
              onClose()
              onOpenStats()
            }}
          >
            Ver mis estadísticas
          </button>
          <button type="button" class="btn btn--primary" onClick={onClose}>
            Entendido, a jugar
          </button>
        </div>
      </div>
    </Modal>
  )
}
