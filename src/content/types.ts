export type QuoteRole = 'jugador' | 'tecnico' | 'dirigente'

export type PlayerPosition = 'arquero' | 'defensor' | 'mediocampista' | 'delantero'

export type PlayerTag =
  | 'libertadores-1979'
  | 'libertadores-1990'
  | 'libertadores-2002'
  | 'ultimos-10'
  | 'actual'

export const QUOTE_ROLES: QuoteRole[] = ['jugador', 'tecnico', 'dirigente']
export const PLAYER_POSITIONS: PlayerPosition[] = [
  'arquero',
  'defensor',
  'mediocampista',
  'delantero',
]
export const PLAYER_TAGS: PlayerTag[] = [
  'libertadores-1979',
  'libertadores-1990',
  'libertadores-2002',
  'ultimos-10',
  'actual',
]

export interface QuoteSource {
  outlet: string
  title?: string | null
  url: string
  publishedAt?: string | null
}

export interface QuoteAuthor {
  id: string
  name: string
  role: QuoteRole
  era?: string
}

export interface Quote {
  id: string
  text: string
  author: QuoteAuthor
  context: string
  year: number | null
  source: QuoteSource
  verifiedAt: string
  notes?: string
  /** Día de calendario (desde el epoch) en que entra en circulación; ver daily.ts. */
  releaseDay?: number
}

export interface PlayerSource {
  outlet: string
  url: string
}

export interface Player {
  id: string
  name: string
  knownAs: string
  wordleWord: string | null
  position: PlayerPosition
  nationality: string
  from: number
  to: number | null
  tags: PlayerTag[]
  titles: string[]
  sources: PlayerSource[]
  verifiedAt: string
  notes?: string
  /** Día de calendario (desde el epoch) en que entra en circulación; ver daily.ts. */
  releaseDay?: number
}

export interface ContentBundle {
  version: string
  epochDate: string
  quotes: Quote[]
  players: Player[]
  generatedAt?: string
}

export const ROLE_LABEL: Record<QuoteRole, string> = {
  jugador: 'Jugador',
  tecnico: 'Técnico',
  dirigente: 'Dirigente',
}

export const POSITION_LABEL: Record<PlayerPosition, string> = {
  arquero: 'Arquero',
  defensor: 'Defensor',
  mediocampista: 'Mediocampista',
  delantero: 'Delantero',
}

export const TAG_LABEL: Record<PlayerTag, string> = {
  'libertadores-1979': 'Campeón Libertadores 1979',
  'libertadores-1990': 'Campeón Libertadores 1990',
  'libertadores-2002': 'Campeón Libertadores 2002',
  'ultimos-10': 'Últimos 10 años',
  actual: 'Plantel actual',
}
