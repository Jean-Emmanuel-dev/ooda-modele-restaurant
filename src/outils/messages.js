import { prix } from './format.js'

// Ces fonctions fabriquent le texte du message WhatsApp.
// Elles ne font rien d'autre : faciles à lire et à tester.

export const MODES = {
  surPlace: 'Sur place',
  aEmporter: 'À emporter',
  livraison: 'Livraison',
}

// Nettoie un texte tapé par le client : espaces en trop, longueur limitée.
// (Pas besoin d'échapper le HTML : React affiche le texte tel quel,
// et encodeURIComponent protège l'adresse WhatsApp.)
export function nettoyer(texte, max = 200) {
  return String(texte || '').replace(/\s+/g, ' ').trim().slice(0, max)
}

export function messageCommande({ nomRestaurant, lignes, mode, fraisLivraison, total, nom, adresse, heure, note }) {
  const parties = [`Bonjour ${nomRestaurant}, je voudrais commander :`, '']
  for (const l of lignes) {
    parties.push(`- ${l.quantite} × ${l.plat.nom} : ${prix(l.sousTotal)}`)
  }
  parties.push('')
  if (mode === 'livraison' && fraisLivraison > 0) parties.push(`Livraison : ${prix(fraisLivraison)}`)
  parties.push(`Total : ${prix(total)}`)
  parties.push('')
  parties.push(`Mode : ${MODES[mode]}`)
  if (mode === 'livraison') parties.push(`Adresse : ${nettoyer(adresse)}`)
  parties.push(`Heure souhaitée : ${nettoyer(heure, 40) || 'dès que possible'}`)
  parties.push(`Nom : ${nettoyer(nom, 60)}`)
  if (nettoyer(note)) parties.push(`Note : ${nettoyer(note)}`)
  return parties.join('\n')
}

export function messageReservation({ nomRestaurant, dateLisible, heure, personnes, nom, note }) {
  const parties = [
    `Bonjour ${nomRestaurant}, je voudrais réserver une table :`,
    '',
    `Date : ${dateLisible}`,
    `Heure : ${heure}`,
    `Personnes : ${personnes}`,
    `Nom : ${nettoyer(nom, 60)}`,
  ]
  if (nettoyer(note)) parties.push(`Note : ${nettoyer(note)}`)
  return parties.join('\n')
}
