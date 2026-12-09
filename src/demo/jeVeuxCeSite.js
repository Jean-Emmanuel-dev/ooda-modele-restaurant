import { ooda } from '../donnees.js'
import { lienWhatsApp } from '../outils/format.js'

// Le message envoyé à Ooda quand le client clique « Je veux ce site ».
// Exemple : « Bonjour Ooda, je veux le modèle Restaurant pour Chez Awa, couleur #C2410C. »
export function messageOoda(nom, couleur) {
  return `Bonjour Ooda, je veux le modèle ${ooda.modele} pour ${nom}, couleur ${couleur}.`
}

// Ouvre WhatsApp vers Ooda avec ce message.
// Tant que ooda.whatsapp est vide dans donnees.js, WhatsApp demande
// à la personne de choisir elle-même le contact.
export function jeVeuxCeSite(nom, couleur) {
  window.open(lienWhatsApp(ooda.whatsapp, messageOoda(nom, couleur)), '_blank', 'noopener')
}
