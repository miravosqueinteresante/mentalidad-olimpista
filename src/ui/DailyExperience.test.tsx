import { fireEvent, render, screen, waitFor, within } from '@testing-library/preact'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import type { DailySelection } from '../content/daily'
import type { Player, Quote } from '../content/types'
import { DailyExperience } from './DailyExperience'

const TARGET = 'ROMERITO'

const quote: Quote = {
  id: 'frase-test',
  text: 'Vengo a ganar la Copa Libertadores.',
  author: { id: 'cubilla', name: 'Luis Cubilla', role: 'tecnico', era: 'DT (1979, 1990)' },
  context: 'Presentación ante el plantel, 1979.',
  year: 1979,
  source: {
    outlet: 'La Nación',
    title: 'Luis Cubilla, ganador',
    url: 'https://example.com/cubilla',
  },
  verifiedAt: '2026-12-30',
}

const player: Player = {
  id: 'romerito',
  name: 'Julio César Romero',
  knownAs: 'Romerito',
  wordleWord: TARGET,
  position: 'mediocampista',
  nationality: 'Paraguay',
  from: 1979,
  to: 1984,
  tags: ['libertadores-1979', 'libertadores-1990'],
  titles: ['Campeón Libertadores 1979', 'Campeón Libertadores 1990'],
  sources: [{ outlet: 'RSSSF', url: 'https://example.com/rsssf' }],
  verifiedAt: '2026-12-30',
  notes: 'Ídolo eterno del Decano.',
}

function makeSelection(overrides: Partial<DailySelection> = {}): DailySelection {
  return {
    date: '2027-01-01',
    dayIndex: 0,
    dateLabel: 'Viernes 1 de enero de 2027',
    quote,
    quoteIndex: 0,
    player,
    playerIndex: 0,
    ...overrides,
  }
}

type WriteText = ReturnType<typeof vi.fn<(text: string) => Promise<void>>>

function setupClipboard(): WriteText {
  const writeText = vi.fn<(text: string) => Promise<void>>().mockResolvedValue(undefined)
  Object.defineProperty(navigator, 'clipboard', {
    value: { writeText },
    configurable: true,
  })
  Object.defineProperty(navigator, 'share', {
    value: undefined,
    configurable: true,
  })
  return writeText
}

function typeWithKeyboard(word: string) {
  for (const letter of word) {
    fireEvent.click(screen.getByRole('button', { name: new RegExp(`^Tecla ${letter}`) }))
  }
}

/** Tecleo por teclado físico: mismo camino que el usuario y mucho más rápido en jsdom. */
function typeFast(word: string) {
  for (const letter of word) fireEvent.keyDown(window, { key: letter.toLowerCase() })
  fireEvent.keyDown(window, { key: 'Enter' })
}

function pressEnter() {
  fireEvent.click(screen.getByRole('button', { name: 'Enviar intento' }))
}

function row(rowIndex: number): HTMLElement {
  return screen.getByTestId('board').querySelector(`[data-row="${rowIndex}"]`) as HTMLElement
}

function tileStates(rowIndex: number): string[] {
  return Array.from(row(rowIndex).querySelectorAll<HTMLElement>('[role="gridcell"]')).map(
    (cell) => cell.dataset.state ?? '',
  )
}

beforeEach(() => {
  setupClipboard()
  // Por defecto el usuario ya vio el reglamento; el test de primera visita lo borra.
  localStorage.setItem('mo.v1.seenHowTo', 'true')
})

afterEach(() => {
  vi.restoreAllMocks()
})

describe('DailyExperience: carga inicial', () => {
  it('muestra la frase, el autor, la fuente y la grilla del largo del jugador', () => {
    render(<DailyExperience selection={makeSelection()} />)

    expect(screen.getByTestId('quote-text')).toHaveTextContent('Vengo a ganar la Copa Libertadores.')
    expect(screen.getByText('Luis Cubilla')).toBeInTheDocument()
    expect(screen.getByText(/Técnico · DT \(1979, 1990\) · 1979/)).toBeInTheDocument()
    const source = screen.getByTestId('quote-source')
    expect(source).toHaveAttribute('href', 'https://example.com/cubilla')
    expect(source).toHaveAttribute('rel', 'noopener noreferrer')

    expect(screen.getByTestId('date-label')).toHaveTextContent('Viernes 1 de enero de 2027')
    const board = screen.getByTestId('board')
    expect(board).toHaveAttribute('data-length', String(TARGET.length))
    expect(screen.getByTestId('attempts')).toHaveTextContent('0/6')
    expect(board.querySelectorAll('[data-row]')).toHaveLength(6)
    expect(row(0).querySelectorAll('[role="gridcell"]')).toHaveLength(TARGET.length)

    // Pistas del jugador siempre visibles.
    expect(screen.getByText('Mediocampista')).toBeInTheDocument()
    expect(screen.getByText('1979–1984')).toBeInTheDocument()
    expect(screen.getByText('Campeón Libertadores 1979')).toBeInTheDocument()
  })

  it('el único botón Compartir está después del juego y antes del pie', () => {
    render(<DailyExperience selection={makeSelection()} />)

    const buttons = screen.getAllByRole('button', { name: /compartir/i })
    expect(buttons).toHaveLength(1)
    const share = screen.getByTestId('share-button')
    const game = screen.getByTestId('game-section')
    const footer = screen.getByRole('contentinfo')
    expect(game.compareDocumentPosition(share) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(share.compareDocumentPosition(footer) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(share).toHaveAccessibleName(/Compartir la frase del día/)
  })

  it('incluye el enlace de descarga del APK en la web', () => {
    render(<DailyExperience selection={makeSelection()} />)
    const link = screen.getByTestId('apk-link')
    expect(link).toHaveAttribute(
      'href',
      'https://github.com/miravosqueinteresante/mentalidad-olimpista/releases/latest/download/mentalidad-olimpista.apk',
    )
  })
})

describe('DailyExperience: jugar', () => {
  it('teclea, borra y no envía una palabra incompleta', () => {
    render(<DailyExperience selection={makeSelection()} />)

    typeWithKeyboard('ROM')
    expect(screen.getByTestId('attempts')).toHaveTextContent('0/6')
    expect(row(0).querySelectorAll('[data-letter]')[0]).toHaveAttribute('data-letter', 'R')

    pressEnter()
    expect(screen.getByTestId('game-message')).toHaveTextContent('Faltan 5 letras')
    const firstTile = row(0).querySelector('[role="gridcell"]') as HTMLElement
    expect(firstTile).toHaveAttribute('data-state', 'empty')
    expect(firstTile).toHaveAttribute('data-letter', 'R')
    expect(screen.getByTestId('attempts')).toHaveTextContent('0/6')

    fireEvent.click(screen.getByRole('button', { name: 'Borrar letra' }))
    expect(row(0).querySelectorAll('[data-letter]')[2]).toHaveAttribute('data-letter', '')

    // Enviar vacío tampoco gasta intento.
    fireEvent.click(screen.getByRole('button', { name: 'Borrar letra' }))
    fireEvent.click(screen.getByRole('button', { name: 'Borrar letra' }))
    pressEnter()
    expect(screen.getByTestId('game-message')).toHaveTextContent('Escribí una palabra')
    expect(screen.getByTestId('attempts')).toHaveTextContent('0/6')
  })

  it('al completar la fila avisa que falta ENTER y resalta la tecla', () => {
    render(<DailyExperience selection={makeSelection()} />)
    const enterKey = () => screen.getByRole('button', { name: 'Enviar intento' })
    const typeLetters = (word: string) => {
      for (const letter of word) fireEvent.keyDown(window, { key: letter.toLowerCase() })
    }

    typeLetters('ROME')
    expect(enterKey()).not.toHaveClass('key--ready')
    expect(screen.getByTestId('game-message')).toHaveTextContent('')

    typeLetters('RITO')
    expect(enterKey()).toHaveClass('key--ready')
    expect(screen.getByTestId('game-message')).toHaveTextContent('¡Listo! Tocá Enter para enviar.')
    expect(screen.getByTestId('attempts')).toHaveTextContent('0/6')

    // Una letra de más no cambia la fila y el aviso sigue.
    fireEvent.keyDown(window, { key: 'x' })
    expect(screen.getByTestId('game-message')).toHaveTextContent('¡Listo! Tocá Enter para enviar.')

    // Borrar una letra quita el aviso y el resaltado hasta completar de nuevo.
    fireEvent.keyDown(window, { key: 'Backspace' })
    expect(enterKey()).not.toHaveClass('key--ready')
    expect(screen.getByTestId('game-message')).toHaveTextContent('')

    fireEvent.keyDown(window, { key: 'o' })
    expect(enterKey()).toHaveClass('key--ready')
    fireEvent.keyDown(window, { key: 'Enter' })
    expect(screen.getByTestId('attempts')).toHaveTextContent('1/6')
    expect(enterKey()).not.toHaveClass('key--ready')
    expect(screen.getByTestId('game-message')).toHaveTextContent('¡Correcto!')
  })

  it('evalúa el intento, colorea teclas y bloquea letras de más', () => {
    render(<DailyExperience selection={makeSelection()} />)

    typeFast('ROMEXXXX')

    expect(row(0)).toHaveClass('board__row--submitted')
    expect(tileStates(0)).toEqual(['correct', 'correct', 'correct', 'correct', 'absent', 'absent', 'absent', 'absent'])
    expect(screen.getByTestId('attempts')).toHaveTextContent('1/6')

    // La fila actual queda vacía tras enviar.
    expect(row(1).querySelector('[data-letter]')).toHaveAttribute('data-letter', '')
    // El teclado conserva el mejor estado.
    expect(screen.getByRole('button', { name: 'Tecla R, verde' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Tecla X, gris' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Tecla E, verde' })).toBeInTheDocument()

    // No se pueden escribir más letras que el largo del objetivo.
    for (const letter of 'ABCDEFGHIJ') fireEvent.keyDown(window, { key: letter.toLowerCase() })
    expect(row(1).querySelectorAll('[data-letter]')[7]).toHaveAttribute('data-letter', 'H')
    expect(row(1).querySelectorAll('[data-letter]')[0]).toHaveAttribute('data-letter', 'A')
  })

  it('funciona con el teclado físico', () => {
    render(<DailyExperience selection={makeSelection()} />)

    for (const letter of 'romerito') {
      fireEvent.keyDown(window, { key: letter })
    }
    fireEvent.keyDown(window, { key: 'Backspace' })
    fireEvent.keyDown(window, { key: 'O' })
    fireEvent.keyDown(window, { key: 'Enter' })

    expect(screen.getByTestId('attempts')).toHaveTextContent('1/6')
    expect(row(0)).toHaveClass('board__row--submitted')
    expect(screen.getByTestId('result-name')).toHaveTextContent('Romerito')
  })

  it('revela hasta dos pistas sin gastar intentos y sin repetir posiciones', () => {
    render(<DailyExperience selection={makeSelection()} />)

    const hint = screen.getByTestId('hint-button')
    expect(hint).toHaveTextContent('2')
    expect(screen.queryByTestId('hint-strip')).not.toBeInTheDocument()

    fireEvent.click(hint)
    // ROMERITO: centro hacia afuera → índice 3 = "E" (4ª letra).
    expect(screen.getByTestId('hint-strip')).toHaveTextContent('4ª')
    expect(screen.getByTestId('hint-strip')).toHaveTextContent('E')
    expect(screen.getByTestId('game-message')).toHaveTextContent('la 4ª letra es E')
    expect(screen.getByTestId('attempts')).toHaveTextContent('0/6')
    expect(hint).toHaveTextContent('1')

    fireEvent.click(hint)
    // Siguiente: índice 4 = "R" (5ª letra).
    expect(screen.getByTestId('hint-strip')).toHaveTextContent('5ª')
    expect(screen.getByTestId('hint-strip').querySelectorAll('.hint-chip')).toHaveLength(2)
    expect(screen.getByTestId('game-message')).toHaveTextContent('la 5ª letra es R')
    expect(hint).toBeDisabled()

    fireEvent.click(hint)
    expect(screen.getByTestId('hint-strip').querySelectorAll('.hint-chip')).toHaveLength(2)
  })

  it('al ganar muestra la tarjeta, guarda el progreso y bloquea el juego', () => {
    const { unmount } = render(<DailyExperience selection={makeSelection()} />)

    typeFast(TARGET)

    expect(screen.getByTestId('result-card')).toBeInTheDocument()
    expect(screen.getByTestId('result-name')).toHaveTextContent('Romerito')
    expect(screen.getByTestId('result-card')).toHaveTextContent('Julio César Romero')
    expect(screen.getByTestId('result-card')).toHaveTextContent('1/6')
    expect(screen.getByTestId('result-card')).toHaveTextContent('Racha 1')
    expect(screen.getByTestId('result-card')).toHaveTextContent('Ídolo eterno del Decano.')
    expect(screen.getByTestId('result-card')).toHaveTextContent('Vuelve mañana')
    expect(screen.getByTestId('game-message')).toHaveTextContent('¡Correcto! Romerito era el jugador del día.')
    expect(screen.getByRole('button', { name: 'Enviar intento' })).toBeDisabled()
    expect(screen.getByRole('button', { name: /^Tecla R/ })).toBeDisabled()
    expect(screen.getByTestId('hint-button')).toBeDisabled()
    expect(screen.getByTestId('share-button')).toHaveAccessibleName(/Compartir mi resultado/)

    // Recarga el mismo día: conserva la partida terminada.
    unmount()
    render(<DailyExperience selection={makeSelection()} />)
    expect(screen.getByTestId('result-card')).toBeInTheDocument()
    expect(screen.getByTestId('attempts')).toHaveTextContent('1/6')
    expect(row(0)).toHaveClass('board__row--submitted')
    expect(screen.getByTestId('result-name')).toHaveTextContent('Romerito')

    // Stats: una sola partida registrada.
    const stats = JSON.parse(localStorage.getItem('mo.v1.stats') ?? '{}')
    expect(stats).toMatchObject({ played: 1, won: 1, currentStreak: 1, maxStreak: 1 })
    expect(stats.distribution).toEqual([1, 0, 0, 0, 0, 0])
  })

  it('al perder muestra la revelación, corta la racha y deshabilita el teclado', () => {
    localStorage.setItem(
      'mo.v1.stats',
      JSON.stringify({
        played: 1,
        won: 1,
        currentStreak: 1,
        maxStreak: 1,
        lastCompletedDate: '2026-12-31',
        distribution: [1, 0, 0, 0, 0, 0],
      }),
    )
    render(<DailyExperience selection={makeSelection()} />)

    // Vía teclado físico: más rápido que 54 clics en jsdom.
    for (let attempt = 0; attempt < 6; attempt++) {
      for (let letter = 0; letter < 8; letter++) fireEvent.keyDown(window, { key: 'z' })
      fireEvent.keyDown(window, { key: 'Enter' })
    }

    expect(screen.getByTestId('attempts')).toHaveTextContent('6/6')
    expect(tileStates(5)).toEqual(Array(8).fill('absent'))
    expect(screen.getByTestId('result-card')).toHaveTextContent('Sin intentos')
    expect(screen.getByTestId('result-card')).toHaveTextContent('X/6')
    expect(screen.queryByText(/Racha/)).not.toBeInTheDocument()
    expect(screen.getByTestId('result-name')).toHaveTextContent('Romerito')
    expect(screen.getByTestId('game-message')).toHaveTextContent('Sin intentos. El jugador era Romerito.')
    expect(screen.getByRole('button', { name: 'Enviar intento' })).toBeDisabled()
    expect(screen.getByTestId('share-button')).toHaveAccessibleName(/Compartir mi resultado/)

    const stats = JSON.parse(localStorage.getItem('mo.v1.stats') ?? '{}')
    expect(stats).toMatchObject({ played: 2, won: 1, currentStreak: 0, maxStreak: 1 })
  })
})

describe('DailyExperience: compartir', () => {
  it('en curso comparte la frase del día', async () => {
    const writeText = setupClipboard()
    render(<DailyExperience selection={makeSelection()} />)

    fireEvent.click(screen.getByTestId('share-button'))

    await waitFor(() =>
      expect(screen.getByTestId('share-feedback')).toHaveTextContent(
        'Texto copiado al portapapeles.',
      ),
    )
    const shared = writeText.mock.calls[0]?.[0]
    expect(shared).toContain('Vengo a ganar la Copa Libertadores.')
    expect(shared).toContain('Luis Cubilla (Técnico)')
    expect(shared).toContain('https://miravosqueinteresante.github.io/mentalidad-olimpista/')
  })

  it('al terminar comparte la grilla sin spoilers', async () => {
    const writeText = setupClipboard()
    render(<DailyExperience selection={makeSelection()} />)

    typeFast(TARGET)
    fireEvent.click(screen.getByTestId('share-button'))

    await waitFor(() =>
      expect(screen.getByTestId('share-feedback')).toHaveTextContent(
        'Texto copiado al portapapeles.',
      ),
    )
    const shared = writeText.mock.calls[0]?.[0]
    expect(shared).toContain('Mentalidad Olimpista · 01/01/2027')
    expect(shared).toContain('🟩🟩🟩🟩🟩🟩🟩🟩')
    expect(shared).toContain('1/6')
    expect(shared).toContain('Racha: 1 🔥')
    expect(shared).not.toContain('Romerito')
    expect(shared).not.toContain('ROMERITO')
    expect(shared).not.toContain('Vengo a ganar')
  })

  it('usa el modo daltónico en la grilla compartida', async () => {
    const writeText = setupClipboard()
    render(<DailyExperience selection={makeSelection()} />)

    // Activar modo daltónico desde Estadísticas.
    fireEvent.click(screen.getByRole('button', { name: 'Estadísticas' }))
    const modal = screen.getByTestId('modal')
    fireEvent.click(within(modal).getByRole('switch', { name: 'Modo daltónico' }))
    fireEvent.keyDown(document, { key: 'Escape' })
    expect(screen.queryByTestId('modal')).not.toBeInTheDocument()

    // Las fichas y teclas muestran símbolos.
    typeFast('ROMEZZZZ')
    expect(row(0).querySelectorAll('.tile__mark')).toHaveLength(8)
    expect(row(0).querySelector('.tile--correct .tile__mark')).toHaveTextContent('✓')
    expect(row(0).querySelector('.tile--absent .tile__mark')).toHaveTextContent('×')

    typeFast('ROMERITO')
    fireEvent.click(screen.getByTestId('share-button'))
    await waitFor(() => expect(writeText).toHaveBeenCalled())
    const shared = writeText.mock.calls[0]?.[0]
    expect(shared).toContain('🟩✓')
    expect(shared).toContain('⬜×')
    expect(shared).toContain('2/6')
  })

  it('si el usuario cancela el diálogo nativo no muestra error', async () => {
    const share = vi.fn().mockRejectedValue(
      Object.assign(new Error('cancelado'), { name: 'AbortError' }),
    )
    Object.defineProperty(navigator, 'share', { value: share, configurable: true })
    render(<DailyExperience selection={makeSelection()} />)

    fireEvent.click(screen.getByTestId('share-button'))
    await waitFor(() =>
      expect(screen.getByTestId('share-feedback')).toHaveTextContent('No se compartió.'),
    )
    expect(share).toHaveBeenCalledWith(
      expect.objectContaining({ text: expect.stringContaining('Luis Cubilla') }),
    )
  })
})

describe('DailyExperience: modales y ajustes', () => {
  it('en la primera visita abre "Cómo jugar" una sola vez', () => {
    localStorage.removeItem('mo.v1.seenHowTo')
    const { unmount } = render(<DailyExperience selection={makeSelection()} />)

    const dialog = screen.getByRole('dialog', { name: 'Cómo jugar' })
    expect(dialog).toBeInTheDocument()
    fireEvent.click(within(dialog).getByRole('button', { name: 'Entendido, a jugar' }))
    expect(screen.queryByTestId('modal')).not.toBeInTheDocument()

    unmount()
    render(<DailyExperience selection={makeSelection()} />)
    expect(screen.queryByTestId('modal')).not.toBeInTheDocument()
  })

  it('atrapa el foco dentro del modal con Tab y Shift+Tab', () => {
    render(<DailyExperience selection={makeSelection()} />)
    const nav = screen.getByRole('navigation', { name: 'Secciones' })
    fireEvent.click(within(nav).getByRole('button', { name: /Cómo jugar/ }))
    const modal = screen.getByTestId('modal')
    const focusables = within(modal)
      .getAllByRole('button')
      .filter((el) => !(el as HTMLButtonElement).disabled)
    const first = focusables[0]
    const last = focusables[focusables.length - 1]

    // Al abrir, el foco arranca en el primer control (Cerrar).
    expect(document.activeElement).toBe(first)
    // Shift+Tab desde el primero da la vuelta hacia el último.
    fireEvent.keyDown(document, { key: 'Tab', shiftKey: true })
    expect(document.activeElement).toBe(last)
    // Tab desde el último vuelve al primero.
    fireEvent.keyDown(document, { key: 'Tab' })
    expect(document.activeElement).toBe(first)
    // Un Tab en el medio no se intercepta.
    const middle = focusables[1]
    middle.focus()
    fireEvent.keyDown(document, { key: 'Tab' })
    expect(document.activeElement).toBe(middle)
  })

  it('abre y cierra "Cómo jugar" y desde ahí abre estadísticas', () => {
    render(<DailyExperience selection={makeSelection()} />)

    const nav = screen.getByRole('navigation', { name: 'Secciones' })
    fireEvent.click(within(nav).getByRole('button', { name: /Cómo jugar/ }))
    const modal = screen.getByRole('dialog', { name: 'Cómo jugar' })
    expect(modal).toHaveTextContent('seis intentos')
    expect(modal).toHaveTextContent('2 letras')

    fireEvent.click(within(modal).getByRole('button', { name: 'Ver mis estadísticas' }))
    expect(screen.getByRole('dialog', { name: 'Estadísticas' })).toBeInTheDocument()
    expect(screen.getByText(/Todavía no hay partidas terminadas/)).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Cerrar' }))
    expect(screen.queryByTestId('modal')).not.toBeInTheDocument()
  })

  it('las estadísticas reflejan las partidas y el modo daltónico persiste', () => {
    localStorage.setItem(
      'mo.v1.stats',
      JSON.stringify({
        played: 4,
        won: 3,
        currentStreak: 2,
        maxStreak: 3,
        lastCompletedDate: '2027-01-01',
        distribution: [0, 2, 1, 0, 0, 0],
      }),
    )
    localStorage.setItem('mo.v1.settings', JSON.stringify({ colorblind: true }))

    render(<DailyExperience selection={makeSelection()} />)
    // El ajuste guardado se aplica ya en la grilla.
    typeFast('ZZZZZZZZ')
    expect(row(0).querySelectorAll('.tile__mark')).toHaveLength(8)

    fireEvent.click(screen.getByRole('button', { name: 'Estadísticas' }))
    const modal = screen.getByRole('dialog', { name: 'Estadísticas' })
    expect(within(modal).getByText('75%')).toBeInTheDocument()
    expect(within(modal).getByText('Racha actual').previousElementSibling).toHaveTextContent('2')
    expect(within(modal).getByText('Mejor racha').previousElementSibling).toHaveTextContent('3')
    expect(within(modal).getByRole('switch', { name: 'Modo daltónico' })).toHaveAttribute(
      'aria-checked',
      'true',
    )
    const bars = modal.querySelectorAll<HTMLElement>('.distribution__bar')
    expect(bars[0]).toHaveAttribute('data-count', '0')
    expect(bars[1]).toHaveAttribute('data-count', '2')
    expect(bars[2]).toHaveAttribute('data-count', '1')
  })
})
