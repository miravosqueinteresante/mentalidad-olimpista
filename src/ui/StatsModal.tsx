import type { RefObject } from 'preact'
import type { Stats } from '../storage/stats'
import { winPercent } from '../storage/stats'
import { Modal } from './Modal'
import { IconSun } from './icons'

interface StatsModalProps {
  open: boolean
  onClose: () => void
  stats: Stats
  colorblind: boolean
  onToggleColorblind: () => void
  returnFocusTo?: RefObject<HTMLElement>
}

export function StatsModal({
  open,
  onClose,
  stats,
  colorblind,
  onToggleColorblind,
  returnFocusTo,
}: StatsModalProps) {
  const max = Math.max(1, ...stats.distribution)

  return (
    <Modal
      open={open}
      eyebrow="Tu historial"
      title="Estadísticas"
      onClose={onClose}
      returnFocusTo={returnFocusTo}
    >
      <div class="stats">
        <div class="stats__grid">
          <div class="stat">
            <span class="stat__value">{stats.played}</span>
            <span class="stat__label">Jugadas</span>
          </div>
          <div class="stat">
            <span class="stat__value">{winPercent(stats)}%</span>
            <span class="stat__label">Ganadas</span>
          </div>
          <div class="stat">
            <span class="stat__value">{stats.currentStreak}</span>
            <span class="stat__label">Racha actual</span>
          </div>
          <div class="stat">
            <span class="stat__value">{stats.maxStreak}</span>
            <span class="stat__label">Mejor racha</span>
          </div>
        </div>

        <h3 class="prose__subtitle">Intentos</h3>
        {stats.played === 0 ? (
          <p class="stats__empty">
            Todavía no hay partidas terminadas. Cuando ganes o pierdas, acá vas a ver tu
            distribución.
          </p>
        ) : (
          <ol class="distribution" aria-label="Distribución de intentos">
            {stats.distribution.map((count, index) => (
              <li class="distribution__row" key={index}>
                <span class="distribution__attempt">{index + 1}</span>
                <span class="distribution__track">
                  <span
                    class="distribution__bar"
                    style={{ width: `${Math.max(4, (count / max) * 100)}%` }}
                    data-count={count}
                  />
                </span>
                <span class="distribution__count">{count}</span>
              </li>
            ))}
          </ol>
        )}

        <div class="setting-row">
          <div class="setting-row__text">
            <span class="setting-row__title">
              <IconSun size={17} /> Modo daltónico
            </span>
            <span class="setting-row__hint">
              Suma un símbolo (✓ ~ ×) a cada color de la grilla y del teclado.
            </span>
          </div>
          <button
            type="button"
            class={`switch ${colorblind ? 'switch--on' : ''}`}
            role="switch"
            aria-checked={colorblind}
            aria-label="Modo daltónico"
            onClick={onToggleColorblind}
          >
            <span class="switch__thumb" />
          </button>
        </div>

        <p class="prose__note">
          Tus datos quedan solo en este dispositivo: no hay cuentas, servidor ni ranking online.
        </p>
      </div>
    </Modal>
  )
}
