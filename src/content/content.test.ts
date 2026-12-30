import { describe, expect, it, vi } from 'vitest'
import {
  BUNDLED_CONTENT,
  ContentValidationError,
  fetchRemoteContent,
  remoteContentUrl,
  validateBundleShape,
} from './content'
import type { ContentBundle } from './types'

function validBundle(): ContentBundle {
  return {
    version: '0.1.0',
    epochDate: '2027-01-01',
    quotes: [
      {
        id: 'frase-1',
        text: 'Frase de prueba.',
        author: { id: 'autor', name: 'Autor', role: 'tecnico', era: 'DT' },
        context: 'Contexto.',
        year: 1990,
        source: { outlet: 'Medio', url: 'https://example.com/nota' },
        verifiedAt: '2026-12-30',
      },
    ],
    players: [
      {
        id: 'jugador-1',
        name: 'Jugador Completo',
        knownAs: 'Jugador',
        wordleWord: 'ROMERITO',
        position: 'delantero',
        nationality: 'Paraguay',
        from: 1979,
        to: 1985,
        tags: ['libertadores-1979'],
        titles: ['Campeón'],
        sources: [{ outlet: 'RSSSF', url: 'https://example.com/plantel' }],
        verifiedAt: '2026-12-30',
      },
    ],
  }
}

describe('remoteContentUrl', () => {
  it('agrega content.json respetando la barra final', () => {
    expect(remoteContentUrl('https://example.com/app')).toBe('https://example.com/app/content.json')
    expect(remoteContentUrl('https://example.com/app/')).toBe('https://example.com/app/content.json')
  })
})

describe('validateBundleShape', () => {
  it('acepta un paquete válido', () => {
    const bundle = validBundle()
    expect(validateBundleShape(bundle)).toBe(bundle)
  })

  it('rechaza estructuras básicas inválidas', () => {
    expect(() => validateBundleShape(null)).toThrow(ContentValidationError)
    expect(() => validateBundleShape({ ...validBundle(), version: '' })).toThrow(/version/)
    expect(() => validateBundleShape({ ...validBundle(), epochDate: '1/1/2027' })).toThrow(
      /epochDate/,
    )
    expect(() => validateBundleShape({ ...validBundle(), quotes: [] })).toThrow(/quotes/)
    expect(() => validateBundleShape({ ...validBundle(), players: [] })).toThrow(/players/)
  })

  it('rechaza frases con fuente no http(s), rol inválido o autor incompleto', () => {
    const badUrl = validBundle()
    badUrl.quotes[0].source.url = 'javascript:alert(1)'
    expect(() => validateBundleShape(badUrl)).toThrow(/source/)

    const badRole = validBundle()
    ;(badRole.quotes[0].author as { role: string }).role = 'hincha'
    expect(() => validateBundleShape(badRole)).toThrow(/author\.role/)

    const noAuthor = validBundle()
    ;(noAuthor.quotes[0] as { author: unknown }).author = null
    expect(() => validateBundleShape(noAuthor)).toThrow(/author/)

    const badYear = validBundle()
    ;(badYear.quotes[0] as { year: unknown }).year = '1990'
    expect(() => validateBundleShape(badYear)).toThrow(/year/)
  })

  it('rechaza jugadores inválidos y duplicados', () => {
    const badWord = validBundle()
    badWord.players[0].wordleWord = 'ROMERITO1'
    expect(() => validateBundleShape(badWord)).toThrow(/wordleWord/)

    const badFromTo = validBundle()
    badFromTo.players[0].to = 1970
    expect(() => validateBundleShape(badFromTo)).toThrow(/from > to/)

    const badTag = validBundle()
    ;(badTag.players[0].tags as string[]).push('inventado')
    expect(() => validateBundleShape(badTag)).toThrow(/tags/)

    const noSources = validBundle()
    noSources.players[0].sources = []
    expect(() => validateBundleShape(noSources)).toThrow(/sources/)

    const dupId = validBundle()
    dupId.players[0].id = dupId.quotes[0].id
    expect(() => validateBundleShape(dupId)).toThrow(/duplicado/)

    const dupWord = validBundle()
    dupWord.players.push({ ...dupWord.players[0], id: 'jugador-2', knownAs: 'Otro' })
    expect(() => validateBundleShape(dupWord)).toThrow(/wordleWord duplicado/)
  })

  it('permite jugadores sin palabra y exige al menos una palabra elegible', () => {
    const withNull = validBundle()
    withNull.players.push({
      ...withNull.players[0],
      id: 'jugador-sin-palabra',
      knownAs: 'Sin Palabra',
      wordleWord: null,
      from: 2002,
      to: null,
    })
    expect(validateBundleShape(withNull).players).toHaveLength(2)

    const none = validBundle()
    none.players[0].wordleWord = null
    expect(() => validateBundleShape(none)).toThrow(/palabras elegibles/)
  })
})

describe('fetchRemoteContent', () => {
  it('descarga y valida el content.json remoto con cache no-cache', async () => {
    const bundle = validBundle()
    const fetchImpl = vi.fn(async () => new Response(JSON.stringify(bundle), { status: 200 }))
    const result = await fetchRemoteContent({
      base: 'https://example.com/app/',
      fetchImpl,
    })
    expect(result.version).toBe('0.1.0')
    expect(fetchImpl).toHaveBeenCalledWith(
      'https://example.com/app/content.json',
      expect.objectContaining({ cache: 'no-cache' }),
    )
  })

  it('falla si el servidor responde error, JSON inválido o contenido que no valida', async () => {
    const notFound = vi.fn(async () => new Response('nope', { status: 404 }))
    await expect(fetchRemoteContent({ fetchImpl: notFound })).rejects.toThrow(/404/)

    const badJson = vi.fn(async () => new Response('{no es json', { status: 200 }))
    await expect(fetchRemoteContent({ fetchImpl: badJson })).rejects.toThrow()

    const badShape = vi.fn(async () => new Response(JSON.stringify({ version: '0.1.0' })))
    await expect(fetchRemoteContent({ fetchImpl: badShape })).rejects.toBeInstanceOf(
      ContentValidationError,
    )
  })

  it('respeta el timeout abortando la solicitud', async () => {
    const never = vi.fn(
      (_input: string, init?: { signal?: AbortSignal }) =>
        new Promise<Response>((_resolve, reject) => {
          init?.signal?.addEventListener('abort', () => {
            const error = new Error('aborted')
            error.name = 'AbortError'
            reject(error)
          })
        }),
    )
    await expect(fetchRemoteContent({ fetchImpl: never, timeoutMs: 5 })).rejects.toThrow()
  })
})

describe('BUNDLED_CONTENT', () => {
  it('el contenido compilado cumple el shape mínimo', () => {
    const bundle = validateBundleShape(BUNDLED_CONTENT)
    expect(bundle.quotes.length).toBeGreaterThanOrEqual(20)
    expect(bundle.players.length).toBeGreaterThanOrEqual(55)
    expect(bundle.epochDate).toBe('2027-01-01')
  })
})
