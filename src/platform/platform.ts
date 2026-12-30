import { Capacitor } from '@capacitor/core'
import { Share } from '@capacitor/share'

export type ShareOutcome = 'shared' | 'copied' | 'cancelled' | 'failed'

export function isNativePlatform(): boolean {
  return Capacitor.isNativePlatform()
}

function isAbortError(error: unknown): boolean {
  return (
    typeof error === 'object' &&
    error !== null &&
    'name' in error &&
    (error as { name?: string }).name === 'AbortError'
  )
}

function isCancelMessage(error: unknown): boolean {
  return error instanceof Error && /cancel/i.test(error.message)
}

async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text)
      return true
    }
  } catch {
    // Seguimos con el fallback clásico.
  }
  try {
    const textarea = document.createElement('textarea')
    textarea.value = text
    textarea.setAttribute('readonly', '')
    textarea.style.position = 'fixed'
    textarea.style.opacity = '0'
    document.body.appendChild(textarea)
    textarea.select()
    const ok = document.execCommand('copy')
    document.body.removeChild(textarea)
    return ok
  } catch {
    return false
  }
}

/**
 * Comparte texto: en la APK usa el diálogo nativo; en web usa Web Share si
 * existe y, si no, copia al portapapeles.
 */
export async function shareText(title: string, text: string): Promise<ShareOutcome> {
  if (isNativePlatform()) {
    try {
      await Share.share({ title, text, dialogTitle: title })
      return 'shared'
    } catch (error) {
      if (isCancelMessage(error)) return 'cancelled'
      return 'failed'
    }
  }

  const nav = navigator as Navigator & { share?: (data: ShareData) => Promise<void> }
  if (typeof nav.share === 'function') {
    try {
      await nav.share({ title, text })
      return 'shared'
    } catch (error) {
      if (isAbortError(error)) return 'cancelled'
      // Algunos navegadores fallan por política de activación: probamos copiar.
    }
  }

  return (await copyToClipboard(text)) ? 'copied' : 'failed'
}
