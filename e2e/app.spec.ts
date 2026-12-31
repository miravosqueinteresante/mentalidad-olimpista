import { readFileSync } from 'node:fs'
import { test, expect } from '@playwright/test'

/**
 * El E2E congela el reloj en el epoch (día 0) para tener una selección
 * determinista: primera frase y primera palabra del pozo (lote de lanzamiento).
 */
const content = JSON.parse(
  readFileSync(new URL('../public/content.json', import.meta.url), 'utf8'),
)

const quote = content.quotes[0]
const pool = content.players.filter(
  (p: { wordleWord: string | null }) => typeof p.wordleWord === 'string',
)
const target: string = pool[0].wordleWord

test.beforeEach(async ({ page }) => {
  await page.clock.install()
  await page.clock.setFixedTime(new Date('2027-01-01T12:00:00Z'))
})

/** Abre la app como usuario recurrente (ya vio «Cómo jugar»). */
async function openApp(page: import('@playwright/test').Page) {
  await page.addInitScript(() => {
    try {
      localStorage.setItem('mo.v1.seenHowTo', 'true')
    } catch {
      /* noop */
    }
  })
  await page.goto('/')
}

test('muestra la frase del día y la grilla del largo del jugador', async ({ page }) => {
  await openApp(page)
  await expect(page.getByTestId('quote-text')).toHaveText(quote.text)
  await expect(page.getByTestId('date-label')).toHaveText(/1 de enero de 2027/)
  const board = page.getByTestId('board')
  await expect(board).toHaveAttribute('data-length', String(target.length))
  await expect(board.locator('[data-row="0"] [role="gridcell"]')).toHaveCount(target.length)
  await expect(page.getByTestId('attempts')).toHaveText('0/6')
})

test('jugar una palabra completa gana y muestra la tarjeta del jugador', async ({ page }) => {
  await openApp(page)

  for (const letter of target) {
    await page.getByRole('button', { name: new RegExp(`^Tecla ${letter}`) }).click()
  }
  // Al completar la fila todavía no se envió: la app avisa y resalta ENTER.
  const enter = page.getByRole('button', { name: 'Enviar intento' })
  await expect(page.getByTestId('game-message')).toHaveText('¡Listo! Tocá Enter para enviar.')
  await expect(enter).toHaveClass(/key--ready/)
  await expect(page.getByTestId('attempts')).toHaveText('0/6')

  await enter.click()
  await expect(page.getByTestId('result-card')).toBeVisible()
  await expect(page.getByTestId('result-name')).toHaveText(pool[0].knownAs)
  await expect(page.getByTestId('attempts')).toHaveText('1/6')
  // El único Compartir queda al final, después del juego.
  const share = page.getByTestId('share-button')
  await expect(share).toHaveText('Compartir')
  await expect(share).toBeVisible()
})

test('"Cómo jugar" abre el reglamento y cierra con Escape', async ({ page }) => {
  await openApp(page)
  await page
    .getByRole('navigation', { name: 'Secciones', exact: true })
    .getByRole('button', { name: 'Cómo jugar' })
    .click()
  const dialog = page.getByRole('dialog', { name: 'Cómo jugar' })
  await expect(dialog).toContainText('seis intentos')
  await expect(dialog).toContainText('Pista')
  await page.keyboard.press('Escape')
  await expect(page.getByTestId('modal')).toHaveCount(0)
})

test('la vista "Fuentes" lista las frases con fuente enlazada', async ({ page }) => {
  await openApp(page)
  await page.getByRole('link', { name: 'Fuentes' }).click()
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Fuentes')
  const quoteLink = page.locator(`a[href="${quote.source.url}"]`).first()
  await expect(quoteLink).toBeVisible()
  await expect(quoteLink).toContainText(quote.source.outlet)
})

test('hay enlace de descarga del APK en la web', async ({ page }) => {
  await openApp(page)
  const link = page.getByTestId('apk-link')
  await expect(link).toHaveAttribute(
    'href',
    'https://github.com/miravosqueinteresante/mentalidad-olimpista/releases/latest/download/mentalidad-olimpista.apk',
  )
})

test('la primera visita abre "Cómo jugar" una sola vez', async ({ page }) => {
  // Sin el flag de visto: contexto limpio.
  await page.goto('/')
  const dialog = page.getByRole('dialog', { name: 'Cómo jugar' })
  await expect(dialog).toBeVisible()
  await expect(dialog).toContainText('seis intentos')
  await dialog.getByRole('button', { name: 'Entendido, a jugar' }).click()
  await expect(page.getByTestId('modal')).toHaveCount(0)

  await page.reload()
  await expect(page.getByTestId('quote-text')).toBeVisible()
  await expect(page.getByRole('dialog', { name: 'Cómo jugar' })).toHaveCount(0)
})
