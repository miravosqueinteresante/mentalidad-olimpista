import type { JSX } from 'preact'
import { useEffect, useMemo, useRef, useState } from 'preact/hooks'
import type { DailySelection } from '../content/daily'
import { POSITION_LABEL, ROLE_LABEL } from '../content/types'
import { pickHintIndex } from '../game/hints'
import { MAX_ATTEMPTS, MAX_HINTS } from '../game/normalize'
import { bestKeyStates, evaluateGuess } from '../game/wordle'
import { assetUrl } from '../platform/assets'
import { isNativePlatform, shareText, type ShareOutcome } from '../platform/platform'
import { APK_URL } from '../share/share'
import { buildQuoteShare, buildResultShare } from '../share/share'
import {
  hasSeenHowTo,
  loadProgress,
  loadSettings,
  loadStats,
  markHowToSeen,
  newProgress,
  recordResult,
  saveProgress,
  saveSettings,
  saveStats,
  type DayStatus,
  type Progress,
  type Settings,
  type Stats,
} from '../storage/stats'
import { GameBoard } from './GameBoard'
import { HowToPlay } from './HowToPlay'
import { IconBook, IconBulb, IconChart, IconDownload, IconShare } from './icons'
import { Keyboard } from './Keyboard'
import { QuoteCard } from './QuoteCard'
import { ResultCard } from './ResultCard'
import { StatsModal } from './StatsModal'

interface DailyExperienceProps {
  selection: DailySelection
}

type ModalName = 'how' | 'stats' | null

function plural(count: number, singular: string, pluralWord: string): string {
  return `${count} ${count === 1 ? singular : pluralWord}`
}

function shareFeedback(outcome: ShareOutcome): string {
  switch (outcome) {
    case 'shared':
      return '¡Compartido!'
    case 'copied':
      return 'Texto copiado al portapapeles.'
    case 'cancelled':
      return 'No se compartió.'
    default:
      return 'No se pudo compartir. Probá de nuevo.'
  }
}

export function DailyExperience({ selection }: DailyExperienceProps) {
  const { player, quote, date } = selection
  const target = player.wordleWord as string
  const native = isNativePlatform() || __IS_NATIVE__

  const [progress, setProgress] = useState<Progress>(
    () => loadProgress(date) ?? newProgress(date),
  )
  const [stats, setStats] = useState<Stats>(() => loadStats())
  const [settings, setSettings] = useState<Settings>(() => loadSettings())
  const [current, setCurrent] = useState('')
  const [shake, setShake] = useState(false)
  const [message, setMessage] = useState('')
  const [shareMessage, setShareMessage] = useState('')
  // Primera visita: se abre el reglamento una sola vez (y se recuerda en el dispositivo).
  const [modal, setModal] = useState<ModalName>(() => {
    if (hasSeenHowTo()) return null
    markHowToSeen()
    return 'how'
  })

  const shakeTimer = useRef<number | null>(null)
  const gameRef = useRef<HTMLElement>(null)

  useEffect(
    () => () => {
      if (shakeTimer.current !== null) window.clearTimeout(shakeTimer.current)
    },
    [],
  )

  const keyStates = useMemo(
    () => bestKeyStates(progress.guesses, progress.results),
    [progress.guesses, progress.results],
  )
  const finished = progress.status !== 'playing'
  const finalStatus = progress.status as Exclude<DayStatus, 'playing'>
  const hintsLeft = Math.max(0, MAX_HINTS - progress.hints.length)
  // La fila está completa pero falta confirmar con ENTER: se avisa y se resalta la tecla.
  const rowComplete = !finished && current.length === target.length
  const era =
    player.to === null
      ? `Desde ${player.from}`
      : player.from === player.to
        ? `${player.from}`
        : `${player.from}–${player.to}`

  function persistProgress(next: Progress) {
    setProgress(next)
    saveProgress(next)
  }

  function nudge(text: string) {
    setMessage(text)
    setShake(true)
    if (shakeTimer.current !== null) window.clearTimeout(shakeTimer.current)
    shakeTimer.current = window.setTimeout(() => {
      setShake(false)
      shakeTimer.current = null
    }, 450)
  }

  function submitGuess() {
    if (finished) return
    if (current.length !== target.length) {
      const missing = target.length - current.length
      nudge(
        current.length === 0
          ? 'Escribí una palabra para empezar.'
          : `Faltan ${plural(missing, 'letra', 'letras')} para completar la palabra.`,
      )
      return
    }

    const result = evaluateGuess(current, target)
    const guesses = [...progress.guesses, current]
    const results = [...progress.results, result]
    const won = result.every((state) => state === 'correct')
    const lost = !won && guesses.length >= MAX_ATTEMPTS
    const status: DayStatus = won ? 'won' : lost ? 'lost' : 'playing'

    persistProgress({ ...progress, guesses, results, status })
    setCurrent('')
    setShareMessage('')

    if (won || lost) {
      const nextStats = recordResult(stats, date, won, guesses.length)
      setStats(nextStats)
      saveStats(nextStats)
      setMessage(
        won
          ? `¡Correcto! ${player.knownAs} era el jugador del día.`
          : `Sin intentos. El jugador era ${player.knownAs}.`,
      )
    } else {
      setMessage('')
    }
  }

  function handleKey(key: string) {
    if (finished) return
    if (key === 'ENTER') {
      submitGuess()
      return
    }
    if (key === 'BACKSPACE') {
      setCurrent((value) => value.slice(0, -1))
      setMessage('')
      return
    }
    if (/^[A-Z]$/.test(key)) {
      setCurrent((value) => (value.length < target.length ? value + key : value))
      setMessage('')
    }
  }

  function handleHint(event: JSX.TargetedMouseEvent<HTMLButtonElement>) {
    // Si fue un clic de puntero, soltamos el foco para que Enter siga enviando intentos.
    if (event.detail > 0) (event.currentTarget as HTMLButtonElement).blur()
    if (finished) return
    const index = pickHintIndex(target.length, progress.hints)
    if (index === null) {
      setMessage('Ya revelaste las dos pistas de hoy.')
      return
    }
    persistProgress({ ...progress, hints: [...progress.hints, index] })
    setMessage(`Pista: la ${index + 1}ª letra es ${target[index]}.`)
  }

  async function handleShare() {
    let title: string
    let text: string
    if (progress.status === 'playing') {
      title = 'Frase del día · Mentalidad Olimpista'
      text = buildQuoteShare({
        text: quote.text,
        author: quote.author.name,
        roleLabel: ROLE_LABEL[quote.author.role],
      })
    } else {
      title = 'Mentalidad Olimpista'
      text = buildResultShare({
        date,
        results: progress.results,
        status: progress.status,
        currentStreak: stats.currentStreak,
        colorblind: settings.colorblind,
      })
    }
    const outcome = await shareText(title, text)
    setShareMessage(shareFeedback(outcome))
  }

  function toggleColorblind() {
    const next = { ...settings, colorblind: !settings.colorblind }
    setSettings(next)
    saveSettings(next)
  }

  // Teclado físico.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (modal) return
      if (event.ctrlKey || event.metaKey || event.altKey) return
      const targetEl = event.target as HTMLElement | null
      if (
        targetEl &&
        (targetEl.tagName === 'INPUT' ||
          targetEl.tagName === 'TEXTAREA' ||
          targetEl.tagName === 'SELECT' ||
          targetEl.isContentEditable)
      ) {
        return
      }
      if (event.key === 'Enter') {
        // Si hay un botón o enlace enfocado, que Enter active ese control.
        if (targetEl && typeof targetEl.closest === 'function' && targetEl.closest('button, a')) {
          return
        }
        event.preventDefault()
        handleKey('ENTER')
      } else if (event.key === 'Backspace') {
        event.preventDefault()
        handleKey('BACKSPACE')
      } else if (/^[a-zA-Z]$/.test(event.key)) {
        handleKey(event.key.toUpperCase())
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  })

  const shareLabel = finished ? 'Compartir mi resultado' : 'Compartir la frase del día'

  return (
    <div class="app" data-colorblind={settings.colorblind ? 'true' : undefined}>
      <div class="app__frame">
        <header class="masthead">
          <div class="masthead__bar">
            <div class="brand">
              <img
                class="brand__mark"
                src={assetUrl('icons/icon-192.png')}
                alt=""
                width="38"
                height="38"
              />
              <span class="brand__text">
                <span class="brand__kicker">Diario del hincha</span>
                <span class="brand__place">Asunción · Paraguay</span>
              </span>
            </div>
            <nav class="masthead__nav" aria-label="Secciones">
              <button
                type="button"
                class="pill-btn"
                onClick={() => setModal('how')}
                aria-haspopup="dialog"
              >
                <IconBook size={16} />
                <span>Cómo jugar</span>
              </button>
              <button
                type="button"
                class="pill-btn pill-btn--icon"
                onClick={() => setModal('stats')}
                aria-label="Estadísticas"
                aria-haspopup="dialog"
                title="Estadísticas"
              >
                <IconChart size={17} />
              </button>
            </nav>
          </div>

          <div class="masthead__hero">
            <p class="masthead__overline">
              <span class="stars" aria-hidden="true">
                ★ ★ ★
              </span>
              <span>Tricampeón de América</span>
              <span class="masthead__years">1979 · 1990 · 2002</span>
            </p>
            <h1 class="masthead__title">
              Mentalidad <em>Olimpista</em>
            </h1>
            <p class="masthead__date" data-testid="date-label">
              {selection.dateLabel}
            </p>
          </div>
        </header>

        <main class="main">
          <QuoteCard quote={quote} />

          <section
            class="game"
            ref={gameRef}
            tabIndex={-1}
            aria-labelledby="game-heading"
            data-testid="game-section"
          >
            <div class="game__panel">
              <div class="game__top">
                <div class="section-head section-head--dark">
                  <span class="folio folio--gold" aria-hidden="true">
                    02
                  </span>
                  <h2 id="game-heading" class="section-head__title">
                    El jugador del día
                  </h2>
                </div>
                <span
                  class="attempts"
                  aria-label={`Intento ${Math.min(progress.guesses.length + 1, MAX_ATTEMPTS)} de ${MAX_ATTEMPTS}`}
                  data-testid="attempts"
                >
                  {progress.guesses.length}
                  <span>/{MAX_ATTEMPTS}</span>
                </span>
              </div>

              <ul class="clues" aria-label="Pistas del jugador">
                <li class="clue">{POSITION_LABEL[player.position]}</li>
                <li class="clue">{era}</li>
                {player.titles.map((title) => (
                  <li class="clue clue--gold" key={title}>
                    {title}
                  </li>
                ))}
              </ul>

              <GameBoard
                target={target}
                guesses={progress.guesses}
                results={progress.results}
                current={current}
                hints={progress.hints}
                status={progress.status}
                shake={shake}
                colorblind={settings.colorblind}
              />

              <div class="game__controls">
                <button
                  type="button"
                  class="btn btn--hint"
                  onClick={handleHint}
                  disabled={finished || hintsLeft === 0}
                  data-testid="hint-button"
                >
                  <IconBulb size={17} />
                  Pista
                  <span class="hint-count" aria-label={`${hintsLeft} disponibles`}>
                    {hintsLeft}
                  </span>
                </button>
                <span class="game__hint-note">No gasta intentos · máx. {MAX_HINTS}</span>
              </div>

              <p
                class={`game__message${rowComplete && !message ? ' game__message--ready' : ''}`}
                role="status"
                aria-live="polite"
                data-testid="game-message"
              >
                {message || (rowComplete ? '¡Listo! Tocá Enter para enviar.' : '')}
              </p>

              <Keyboard
                keyStates={keyStates}
                onKey={handleKey}
                disabled={finished}
                colorblind={settings.colorblind}
                ready={rowComplete}
              />
            </div>

            {finished && (
              <ResultCard
                player={player}
                status={finalStatus}
                attempts={progress.guesses.length}
                currentStreak={stats.currentStreak}
              />
            )}
          </section>

          <div class="share-block">
            <button
              type="button"
              class="share-btn"
              onClick={handleShare}
              aria-label={`${shareLabel}. Compartir`}
              data-testid="share-button"
            >
              <IconShare size={21} />
              <span>Compartir</span>
            </button>
            <p class="share-note">
              {finished
                ? 'Compartí tu resultado sin spoilers: solo la grilla de colores.'
                : 'Compartí la frase del día con otro hincha.'}
            </p>
            <p class="share-feedback" role="status" aria-live="polite" data-testid="share-feedback">
              {shareMessage}
            </p>
          </div>

          <footer class="footer">
            <nav class="footer__links" aria-label="Más secciones">
              <a class="footer__link" href="#/fuentes">
                <IconBook size={16} />
                Fuentes
              </a>
              <button type="button" class="footer__link footer__link--btn" onClick={() => setModal('how')}>
                Cómo jugar
              </button>
              {!native && (
                <a
                  class="footer__link footer__link--apk"
                  href={APK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="apk-link"
                >
                  <IconDownload size={16} />
                  Descargar APK
                </a>
              )}
            </nav>
            <p class="footer__disclaimer">
              <strong>App de hinchas, no oficial.</strong> Sin afiliación con el Club Olimpia.
            </p>
            <p class="footer__fine">v{__APP_VERSION__} · Hecho en Asunción para el hincha franjeado</p>
          </footer>
        </main>
      </div>

      <HowToPlay
        open={modal === 'how'}
        onClose={() => setModal(null)}
        onOpenStats={() => setModal('stats')}
        returnFocusTo={gameRef}
      />
      <StatsModal
        open={modal === 'stats'}
        onClose={() => setModal(null)}
        stats={stats}
        colorblind={settings.colorblind}
        onToggleColorblind={toggleColorblind}
        returnFocusTo={gameRef}
      />
    </div>
  )
}
