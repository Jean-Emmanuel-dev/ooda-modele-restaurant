import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import App from './App.jsx'
// Les polices sont dans le projet (paquets @fontsource, licence OFL) :
// pas d'appel à Google Fonts, et le navigateur ne télécharge que les
// lettres utiles (latin).
import '@fontsource/young-serif/400.css'
import '@fontsource-variable/figtree/wght.css'
import './styles/base.css'
import './styles/pages.css'

// HashRouter : les pages s'écrivent après un # (…/#/menu).
// Avantage : aucun réglage de serveur, le site marche sur n'importe quel hébergeur.
// Service worker (fabriqué au build, voir vite.config.js) : seulement sur
// le site final, pas pendant le développement.
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {
      /* navigateur sans service worker : le site marche quand même */
    })
  })
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </StrictMode>,
)
