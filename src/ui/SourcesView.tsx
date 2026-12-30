import { useState } from 'preact/hooks'
import type { ContentBundle } from '../content/types'
import { POSITION_LABEL, ROLE_LABEL } from '../content/types'
import { assetUrl } from '../platform/assets'
import { IconArrowLeft, IconBook, IconExternal, IconUser } from './icons'

interface SourcesViewProps {
  content: ContentBundle
}

export function SourcesView({ content }: SourcesViewProps) {
  const [showPlayers, setShowPlayers] = useState(false)
  const playable = content.players.filter((player) => player.wordleWord !== null).length

  return (
    <div class="app app--sources">
      <div class="app__frame">
        <header class="sources-head">
          <a class="sources-head__back" href="#/">
            <IconArrowLeft size={18} />
            Volver al juego
          </a>
          <div class="sources-head__brand">
            <img
              class="brand__mark"
              src={assetUrl('icons/icon-192.png')}
              alt=""
              width="38"
              height="38"
            />
            <span class="brand__name">Mentalidad Olimpista</span>
          </div>
          <span class="eyebrow eyebrow--gold">Archivo y transparencia</span>
          <h1 class="sources-head__title">
            Fuentes <em>verificables</em>
          </h1>
          <p class="sources-head__intro">
            Cada frase y cada ficha de jugador de esta app tiene una fuente enlazada y una fecha de
            verificación. Si algo no se puede respaldar, no se publica.
          </p>
          <p class="sources-head__counts">
            {content.quotes.length} frases · {content.players.length} jugadores · {playable}{' '}
            palabras en el pozo del juego
          </p>
        </header>

        <main class="sources-main">
          <section aria-labelledby="sources-quotes-title">
            <div class="section-head">
              <span class="folio" aria-hidden="true">
                01
              </span>
              <h2 id="sources-quotes-title" class="section-head__title">
                Frases publicadas
              </h2>
              <span class="section-head__rule" aria-hidden="true" />
            </div>
            <ol class="archive">
              {content.quotes.map((quote, index) => (
                <li class="archive__item" key={quote.id}>
                  <span class="archive__index">{String(index + 1).padStart(2, '0')}</span>
                  <div class="archive__body">
                    <blockquote class="archive__quote">“{quote.text}”</blockquote>
                    <p class="archive__author">
                      <strong>{quote.author.name}</strong> · {ROLE_LABEL[quote.author.role]}
                      {quote.year ? ` · ${quote.year}` : ''}
                    </p>
                    <p class="archive__context">{quote.context}</p>
                    {quote.notes && <p class="archive__notes">Nota: {quote.notes}</p>}
                    <p class="archive__links">
                      <a
                        class="inline-link"
                        href={quote.source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {quote.source.outlet}
                        {quote.source.title ? ` — ${quote.source.title}` : ''}
                        <IconExternal size={12} />
                      </a>
                      <span class="archive__verified">Verificado: {quote.verifiedAt}</span>
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section aria-labelledby="sources-players-title" class="sources-players">
            <div class="section-head">
              <span class="folio" aria-hidden="true">
                02
              </span>
              <h2 id="sources-players-title" class="section-head__title">
                Jugadores de la base
              </h2>
              <span class="section-head__rule" aria-hidden="true" />
            </div>

            <div class="spoiler-box">
              <span class="spoiler-box__icon" aria-hidden="true">
                <IconBook size={22} />
              </span>
              <div>
                <h3 class="spoiler-box__title">Atención: acá están todos los jugadores</h3>
                <p class="spoiler-box__text">
                  Esta lista incluye a los jugadores que todavía no salieron como desafío del día.
                  Si querés conservar la sorpresa, volvé al juego y mirá esta sección después.
                </p>
                <button
                  type="button"
                  class="btn btn--primary btn--small"
                  onClick={() => setShowPlayers((value) => !value)}
                  aria-expanded={showPlayers}
                >
                  {showPlayers ? 'Ocultar jugadores' : `Mostrar jugadores (${content.players.length})`}
                </button>
              </div>
            </div>

            {showPlayers && (
              <ul class="players-archive" data-testid="players-archive">
                {content.players.map((player) => (
                  <li class="player-card" key={player.id}>
                    <div class="player-card__head">
                      <span class="player-card__icon" aria-hidden="true">
                        <IconUser size={16} />
                      </span>
                      <div>
                        <h3 class="player-card__name">{player.knownAs}</h3>
                        {player.name !== player.knownAs && (
                          <p class="player-card__full">{player.name}</p>
                        )}
                      </div>
                      {player.wordleWord ? (
                        <span class="player-card__word" title="Palabra del juego">
                          {player.wordleWord}
                        </span>
                      ) : (
                        <span class="player-card__word player-card__word--muted" title="Fuera del pozo del juego">
                          sin palabra
                        </span>
                      )}
                    </div>
                    <p class="player-card__meta">
                      {POSITION_LABEL[player.position]} · {player.nationality} · En Olimpia:{' '}
                      {player.to === null
                        ? `desde ${player.from}`
                        : player.from === player.to
                          ? player.from
                          : `${player.from}–${player.to}`}
                    </p>
                    {player.titles.length > 0 && (
                      <p class="player-card__titles">{player.titles.join(' · ')}</p>
                    )}
                    {player.notes && <p class="player-card__notes">Nota: {player.notes}</p>}
                    <p class="player-card__links">
                      {player.sources.map((source) => (
                        <a
                          key={source.url}
                          class="inline-link"
                          href={source.url}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {source.outlet}
                          <IconExternal size={12} />
                        </a>
                      ))}
                      <span class="archive__verified">Verificado: {player.verifiedAt}</span>
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <footer class="sources-foot">
            <p>
              <strong>App de hinchas, no oficial.</strong> Sin afiliación con el Club Olimpia. Las
              citas pertenecen a sus autores y se reproducen de forma breve con atribución y enlace
              a la fuente. Si sos autor o derecho-habiente y querés corregir o retirar un contenido,
              se hace a pedido.
            </p>
            <a class="btn btn--ghost btn--small" href="#/">
              <IconArrowLeft size={16} /> Volver al juego
            </a>
          </footer>
        </main>
      </div>
    </div>
  )
}
