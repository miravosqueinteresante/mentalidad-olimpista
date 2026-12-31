export const STORAGE_PREFIX = 'mo.v1.'
export const KEYS = {
  progress: 'progress',
  stats: 'stats',
  settings: 'settings',
  content: 'content',
  seenHowTo: 'seenHowTo',
} as const

const memory = new Map<string, string>()

function backend(): Pick<Storage, 'getItem' | 'setItem' | 'removeItem'> {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const probe = `${STORAGE_PREFIX}__probe__`
      window.localStorage.setItem(probe, '1')
      window.localStorage.removeItem(probe)
      return window.localStorage
    }
  } catch {
    // Modo privado, cuota o storage bloqueado: seguimos en memoria.
  }
  return {
    getItem: (key) => memory.get(key) ?? null,
    setItem: (key, value) => {
      memory.set(key, value)
    },
    removeItem: (key) => {
      memory.delete(key)
    },
  }
}

export function loadJSON<T>(key: string, fallback: T): T {
  try {
    const raw = backend().getItem(`${STORAGE_PREFIX}${key}`)
    if (raw === null) return fallback
    const parsed: unknown = JSON.parse(raw)
    if (parsed === null || parsed === undefined) return fallback
    return parsed as T
  } catch {
    return fallback
  }
}

export function saveJSON(key: string, value: unknown): void {
  try {
    backend().setItem(`${STORAGE_PREFIX}${key}`, JSON.stringify(value))
  } catch {
    try {
      memory.set(`${STORAGE_PREFIX}${key}`, JSON.stringify(value))
    } catch {
      // Sin persistencia posible; la app sigue funcionando en memoria.
    }
  }
}

export function removeKey(key: string): void {
  try {
    backend().removeItem(`${STORAGE_PREFIX}${key}`)
  } catch {
    memory.delete(`${STORAGE_PREFIX}${key}`)
  }
}
