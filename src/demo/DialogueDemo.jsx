import { useEffect, useRef, useState } from 'react'
import { EVENEMENT_DEMO } from '../outils/envoi.js'
import { jeVeuxCeSite } from './jeVeuxCeSite.js'
import { useIdentite } from './useIdentite.js'
import './demo.css'

// La fenêtre « Ceci est une démo ».
// Elle écoute l'évènement envoyé par envoyerSurWhatsApp() (outils/envoi.js)
// et montre le message qui partirait sur le vrai site.
export default function DialogueDemo() {
  const { nom, couleur } = useIdentite()
  const fenetre = useRef(null)
  const [message, setMessage] = useState('')

  useEffect(() => {
    function afficher(e) {
      setMessage(e.detail?.message || '')
      fenetre.current?.showModal()
    }
    window.addEventListener(EVENEMENT_DEMO, afficher)
    return () => window.removeEventListener(EVENEMENT_DEMO, afficher)
  }, [])

  return (
    <dialog
      ref={fenetre}
      className="dialogue-demo"
      aria-labelledby="dialogue-demo-titre"
      onClick={(e) => e.target === e.currentTarget && fenetre.current.close()}
    >
      <h2 id="dialogue-demo-titre">Ceci est une démo</h2>
      <p>Rien n’a été envoyé. Sur le vrai site, ce message part directement sur le WhatsApp du restaurant :</p>
      {message && <pre className="recap__message">{message}</pre>}
      <div className="dialogue-demo__boutons">
        <button type="button" className="bouton bouton--plein" onClick={() => jeVeuxCeSite(nom, couleur)}>
          Je veux ce site
        </button>
        <button type="button" className="bouton bouton--contour" onClick={() => fenetre.current.close()}>
          Continuer la visite
        </button>
      </div>
    </dialog>
  )
}
