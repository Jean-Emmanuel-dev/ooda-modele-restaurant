import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import App from './App.jsx'
import './styles/base.css'
import './styles/pages.css'

// HashRouter : les pages s'écrivent après un # (…/#/menu).
// Avantage : aucun réglage de serveur, le site marche sur n'importe quel hébergeur.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </StrictMode>,
)
