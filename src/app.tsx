import { useEffect, useMemo, useState } from 'preact/hooks'
import { BUNDLED_CONTENT, fetchRemoteContent, validateBundleShape } from './content/content'
import { paraguayDateString, selectDailyForDate } from './content/daily'
import type { ContentBundle } from './content/types'
import { isNativePlatform } from './platform/platform'
import { KEYS, loadJSON, saveJSON } from './storage/storage'
import { DailyExperience } from './ui/DailyExperience'
import { SourcesView } from './ui/SourcesView'

/** En la APK arranca con la última copia remota válida; si no, con lo incluido. */
export function loadStartupContent(): ContentBundle {
  if (isNativePlatform() || __IS_NATIVE__) {
    try {
      const cached = loadJSON<unknown>(KEYS.content, null)
      if (cached) return validateBundleShape(cached)
    } catch {
      // Caché corrupta o incompatible: seguimos con el contenido compilado.
    }
  }
  return BUNDLED_CONTENT
}

function currentRoute(): string {
  return window.location.hash.replace(/^#\/?/, '').split('?')[0]
}

export function App() {
  const [content] = useState<ContentBundle>(loadStartupContent)
  const [today, setToday] = useState(() => paraguayDateString())
  const [route, setRoute] = useState(() => currentRoute())

  // Refresco de contenido en la APK: se guarda para el próximo inicio, nunca
  // se aplica a mitad de una partida.
  useEffect(() => {
    if (!isNativePlatform() && !__IS_NATIVE__) return
    let cancelled = false
    fetchRemoteContent()
      .then((bundle) => {
        if (!cancelled) saveJSON(KEYS.content, bundle)
      })
      .catch(() => {
        // Sin red o contenido remoto inválido: queda la copia local.
      })
    return () => {
      cancelled = true
    }
  }, [])

  // Cambio de día a la medianoche de Paraguay: al enfocar y cada 20 segundos.
  useEffect(() => {
    const checkDay = () => {
      const next = paraguayDateString()
      setToday((previous) => (previous === next ? previous : next))
    }
    const timer = window.setInterval(checkDay, 20_000)
    window.addEventListener('focus', checkDay)
    document.addEventListener('visibilitychange', checkDay)
    return () => {
      window.clearInterval(timer)
      window.removeEventListener('focus', checkDay)
      document.removeEventListener('visibilitychange', checkDay)
    }
  }, [])

  useEffect(() => {
    const onHashChange = () => setRoute(currentRoute())
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const selection = useMemo(
    () => selectDailyForDate(content, today),
    [content, today],
  )

  if (route === 'fuentes') {
    return <SourcesView content={content} />
  }

  return <DailyExperience key={`${today}:${content.version}`} selection={selection} />
}
