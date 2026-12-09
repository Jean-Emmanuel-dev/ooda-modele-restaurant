import { horaires, reservations } from '../donnees.js'
import { heure } from './format.js'

// "2026-12-24" -> objet Date à minuit, heure locale.
// (new Date("2026-12-24") lirait la date en UTC : à éviter.)
export function lireDate(texte) {
  const [a, m, j] = String(texte).split('-').map(Number)
  if (!a || !m || !j) return null
  const d = new Date(a, m - 1, j)
  return Number.isNaN(d.getTime()) ? null : d
}

// Date -> "2026-12-24" (le format des champs type="date")
export function ecrireDate(d) {
  const deux = (n) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${deux(d.getMonth() + 1)}-${deux(d.getDate())}`
}

// "mercredi 24 décembre"
export function dateLisible(d) {
  return d.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })
}

const enMinutes = (t) => {
  const [h, m] = t.split(':').map(Number)
  return h * 60 + m
}

// La liste des heures de réservation possibles pour un jour donné.
// Renvoie [] si le restaurant est fermé ce jour-là.
export function creneauxDuJour(date, maintenant = new Date()) {
  const jour = horaires.find((h) => h.jour === date.getDay())
  if (!jour || !jour.ouverture) return []

  const debut = enMinutes(jour.ouverture)
  let fin = enMinutes(jour.fermeture)
  if (fin <= debut) fin += 24 * 60 // fermeture à minuit ou après
  const dernier = fin - reservations.derniereAvantFermeture

  // Aujourd'hui : pas de créneau déjà passé (on garde 30 min de marge).
  const estAujourdhui = ecrireDate(date) === ecrireDate(maintenant)
  const minimum = estAujourdhui ? maintenant.getHours() * 60 + maintenant.getMinutes() + 30 : 0

  const liste = []
  for (let t = debut; t <= dernier; t += reservations.intervalleMinutes) {
    if (t < minimum || t >= 24 * 60) continue
    const texte = `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`
    liste.push({ valeur: texte, libelle: heure(texte) })
  }
  return liste
}
