import { fireEvent, render, screen, within } from '@testing-library/preact'
import { describe, expect, it } from 'vitest'
import type { ContentBundle } from '../content/types'
import { SourcesView } from './SourcesView'

const content: ContentBundle = {
  version: '0.1.0',
  epochDate: '2027-01-01',
  quotes: [
    {
      id: 'q1',
      text: 'Primera frase verificada.',
      author: { id: 'a1', name: 'Luis Cubilla', role: 'tecnico', era: 'DT' },
      context: 'Conferencia de prensa.',
      year: 1979,
      source: {
        outlet: 'La Nación',
        title: 'Nota de archivo',
        url: 'https://example.com/nota-1',
      },
      verifiedAt: '2026-12-30',
    },
  ],
  players: [
    {
      id: 'p1',
      name: 'Julio César Romero',
      knownAs: 'Romerito',
      wordleWord: 'ROMERITO',
      position: 'mediocampista',
      nationality: 'Paraguay',
      from: 1979,
      to: 1984,
      tags: ['libertadores-1979'],
      titles: ['Campeón Libertadores 1979'],
      sources: [{ outlet: 'RSSSF', url: 'https://example.com/rsssf' }],
      verifiedAt: '2026-12-30',
    },
    {
      id: 'p2',
      name: 'Jugador sin palabra',
      knownAs: 'Sin Palabra',
      wordleWord: null,
      position: 'defensor',
      nationality: 'Paraguay',
      from: 2002,
      to: null,
      tags: ['libertadores-2002'],
      titles: [],
      sources: [{ outlet: 'ABC Color', url: 'https://example.com/abc' }],
      verifiedAt: '2026-12-30',
    },
  ],
}

describe('SourcesView', () => {
  it('lista las frases con autor, fuente enlazada y fecha de verificación', () => {
    render(<SourcesView content={content} />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Fuentes verificables')
    expect(screen.getByText(/1 frases · 2 jugadores · 1 palabras/)).toBeInTheDocument()

    const quoteLink = screen.getByRole('link', { name: /La Nación — Nota de archivo/ })
    expect(quoteLink).toHaveAttribute('href', 'https://example.com/nota-1')
    expect(quoteLink).toHaveAttribute('target', '_blank')
    expect(quoteLink).toHaveAttribute('rel', 'noopener noreferrer')
    expect(screen.getByText('Verificado: 2026-12-30')).toBeInTheDocument()
  })

  it('mantiene los jugadores ocultos hasta confirmar spoilers', () => {
    render(<SourcesView content={content} />)
    expect(screen.queryByTestId('players-archive')).not.toBeInTheDocument()
    expect(screen.queryByText('ROMERITO')).not.toBeInTheDocument()

    const toggle = screen.getByRole('button', { name: 'Mostrar jugadores (2)' })
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    fireEvent.click(toggle)

    const list = screen.getByTestId('players-archive')
    expect(toggle).toHaveAttribute('aria-expanded', 'true')
    expect(within(list).getByText('Romerito')).toBeInTheDocument()
    expect(within(list).getByText('ROMERITO')).toBeInTheDocument()
    expect(within(list).getByText('Sin Palabra')).toBeInTheDocument()
    expect(within(list).getByText('sin palabra')).toBeInTheDocument()
    const playerLink = within(list).getByRole('link', { name: /RSSSF/ })
    expect(playerLink).toHaveAttribute('href', 'https://example.com/rsssf')

    fireEvent.click(screen.getByRole('button', { name: 'Ocultar jugadores' }))
    expect(screen.queryByTestId('players-archive')).not.toBeInTheDocument()
  })

  it('muestra el aviso de app no oficial y el enlace de vuelta', () => {
    render(<SourcesView content={content} />)
    expect(screen.getByText(/App de hinchas, no oficial/)).toBeInTheDocument()
    const backLinks = screen.getAllByRole('link', { name: /Volver al juego/ })
    expect(backLinks).toHaveLength(2)
    for (const link of backLinks) expect(link).toHaveAttribute('href', '#/')
  })
})
