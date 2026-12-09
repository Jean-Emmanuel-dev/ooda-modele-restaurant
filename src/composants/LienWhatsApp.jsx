import { restaurant } from '../donnees.js'
import { envoyerSurWhatsApp } from '../outils/envoi.js'
import { lienWhatsApp } from '../outils/format.js'

// Un lien « Écrire sur WhatsApp » vers le restaurant.
// C'est un vrai lien <a> (il marche même si JavaScript plante), mais au clic
// on passe par envoyerSurWhatsApp() pour que la démo puisse l'intercepter.
export default function LienWhatsApp({ message = '', className, children }) {
  return (
    <a
      className={className}
      href={lienWhatsApp(restaurant.whatsapp, message)}
      target="_blank"
      rel="noreferrer"
      onClick={(e) => {
        e.preventDefault()
        envoyerSurWhatsApp(restaurant.whatsapp, message)
      }}
    >
      {children}
    </a>
  )
}
