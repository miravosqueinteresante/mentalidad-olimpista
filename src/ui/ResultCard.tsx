import type { Player } from '../content/types'
import { POSITION_LABEL } from '../content/types'
import type { DayStatus } from '../storage/stats'
import { IconExternal, IconTrophy } from './icons'

interface ResultCardProps {
  player: Player
  status: Exclude<DayStatus, 'playing'>
  attempts: number
  currentStreak: number
}

export function ResultCard({ player, status, attempts, currentStreak }: ResultCardProps) {
  const won = status === 'won'
  const years =
    player.to === null
      ? `Desde ${player.from}`
      : player.from === player.to
        ? `${player.from}`
        : `${player.from}–${player.to}`

  return (
    <section class="result" aria-live="polite" data-testid="result-card">
      <div class="result__banner">
        <span class="result__badge">
          <IconTrophy size={20} />
          {won ? '¡Correcto!' : 'Sin intentos'}
        </span>
        <span class="result__score">
          {won ? `${attempts}/6` : 'X/6'}
          {currentStreak > 0 ? ` · Racha ${currentStreak} 🔥` : ''}
        </span>
      </div>

      <p class="result__kicker">El jugador era</p>
      <h3 class="result__name" data-testid="result-name">
        {player.knownAs}
      </h3>
      {player.name !== player.knownAs && <p class="result__full">{player.name}</p>}

      <dl class="result__facts">
        <div>
          <dt>Puesto</dt>
          <dd>{POSITION_LABEL[player.position]}</dd>
        </div>
        <div>
          <dt>Nacionalidad</dt>
          <dd>{player.nationality}</dd>
        </div>
        <div>
          <dt>En Olimpia</dt>
          <dd>{years}</dd>
        </div>
      </dl>

      {player.titles.length > 0 && (
        <ul class="result__titles" aria-label="Logros con Olimpia">
          {player.titles.map((title) => (
            <li key={title}>{title}</li>
          ))}
        </ul>
      )}

      {player.notes && <p class="result__notes">{player.notes}</p>}

      <p class="result__next">Vuelve mañana: a las 00:00 de Paraguay hay nuevo jugador y nueva frase.</p>

      <p class="result__sources">
        <span>Fuente{player.sources.length > 1 ? 's' : ''}:</span>
        {player.sources.map((source) => (
          <a
            key={source.url}
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            class="inline-link"
          >
            {source.outlet}
            <IconExternal size={12} />
          </a>
        ))}
      </p>
    </section>
  )
}
