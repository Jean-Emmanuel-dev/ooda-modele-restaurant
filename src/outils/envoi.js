import { demo } from '../demo/parametres.js'
import { lienWhatsApp } from './format.js'

// Nom de l'évènement que la fenêtre « Ceci est une démo » écoute.
export const EVENEMENT_DEMO = 'ooda-demo-envoi'

// Toutes les commandes, réservations et liens WhatsApp passent par ici.
//  - Vrai site : on ouvre WhatsApp avec le message prêt.
//  - Démo : on n'envoie rien. On prévient la fenêtre de démo, qui
//    affiche « Ceci est une démo » avec le message qui serait parti.
export function envoyerSurWhatsApp(numero, message) {
  if (demo.actif) {
    window.dispatchEvent(new CustomEvent(EVENEMENT_DEMO, { detail: { message } }))
    return
  }
  window.open(lienWhatsApp(numero, message), '_blank', 'noopener')
}
