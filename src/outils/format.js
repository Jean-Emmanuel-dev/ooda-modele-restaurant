import { horaires } from '../donnees.js'

// 4500 -> "4 500 FCFA"
const nombre = new Intl.NumberFormat('fr-FR')
export function prix(montant) {
  return `${nombre.format(montant)} FCFA`
}

// "11:30" -> "11 h 30"   "23:00" -> "23 h"   "00:00" -> "minuit"
export function heure(texte) {
  if (texte === '00:00') return 'minuit'
  const [h, m] = texte.split(':')
  return m === '00' ? `${Number(h)} h` : `${Number(h)} h ${m}`
}

// "11:30" -> 690 (minutes depuis minuit). "00:00" en fermeture = 1440.
function minutes(texte, estFermeture = false) {
  const [h, m] = texte.split(':').map(Number)
  const total = h * 60 + m
  return estFermeture && total === 0 ? 24 * 60 : total
}

// Dit si le restaurant est ouvert maintenant, en une phrase courte.
export function etatOuverture(maintenant = new Date()) {
  const jour = horaires.find((h) => h.jour === maintenant.getDay())
  if (!jour || !jour.ouverture) return { ouvert: false, phrase: 'Fermé aujourd’hui' }

  const actuel = maintenant.getHours() * 60 + maintenant.getMinutes()
  const debut = minutes(jour.ouverture)
  const fin = minutes(jour.fermeture, true)

  if (actuel < debut) return { ouvert: false, phrase: `Ouvre aujourd’hui à ${heure(jour.ouverture)}` }
  if (actuel >= fin) return { ouvert: false, phrase: 'Fermé pour ce soir' }
  return { ouvert: true, phrase: `Ouvert jusqu’à ${heure(jour.fermeture)}` }
}

// Lien WhatsApp avec un message déjà écrit.
// Sans numéro, WhatsApp laisse la personne choisir le contact.
export function lienWhatsApp(numero, message = '') {
  const chiffres = String(numero || '').replace(/\D/g, '')
  const texte = message ? `?text=${encodeURIComponent(message)}` : ''
  return `https://wa.me/${chiffres}${texte}`
}
