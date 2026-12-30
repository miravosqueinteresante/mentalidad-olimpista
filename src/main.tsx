import '@fontsource-variable/archivo'
import '@fontsource-variable/newsreader'
import '@fontsource-variable/newsreader/wght-italic.css'
import '@fontsource-variable/source-sans-3'
import './styles/tokens.css'
import './styles/app.css'
import { render } from 'preact'
import { registerSW } from 'virtual:pwa-register'
import { App } from './app'

if (!__IS_NATIVE__) {
  registerSW({ immediate: true })
}

const root = document.getElementById('app')
if (root) render(<App />, root)
