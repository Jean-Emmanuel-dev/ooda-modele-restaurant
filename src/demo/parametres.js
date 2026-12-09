// =====================================================================
//  Les règles du mode démo (les mêmes que pour le modèle de Paul) :
//    ?demo=1             active la démo
//    &nom=Chez%20Awa     remplace le nom (30 caractères maximum)
//    &couleur=C2410C     change la couleur (6 caractères 0-9 / A-F)
//  Les paramètres sont avant le # :  /?demo=1&nom=Chez%20Awa#/menu
//  Sans demo=1, on ignore nom et couleur : c'est le site du vrai client.
// =====================================================================

export const NOM_MAX = 30

// Nettoie un nom : retire les caractères invisibles, les espaces en trop,
// et coupe à 30 caractères. Array.from compte correctement les lettres
// accentuées et les emojis (un emoji = 1 caractère).
// Rien à faire contre « <script> » : React l'affiche comme du texte.
export function nettoyerNom(brut) {
  const propre = String(brut ?? '')
    .replace(/\p{Cc}/gu, ' ') // caractères de contrôle (retour à la ligne…) -> espace
    .replace(/\s+/g, ' ')
    .trim()
  return Array.from(propre).slice(0, NOM_MAX).join('').trim()
}

// "c2410c" -> "#C2410C" ; tout le reste -> null (on garde la couleur d'origine)
export function lireCouleur(brut) {
  const texte = String(brut ?? '').trim()
  return /^[0-9A-Fa-f]{6}$/.test(texte) ? `#${texte.toUpperCase()}` : null
}

// Lit l'adresse une fois pour toutes.
// Exemple : lireParametres('?demo=1&nom=Chez%20Awa')
//   -> { actif: true, nom: 'Chez Awa', couleur: null }
export function lireParametres(search) {
  const p = new URLSearchParams(search)
  const actif = p.get('demo') === '1'
  if (!actif) return { actif: false, nom: null, couleur: null }
  return {
    actif: true,
    nom: nettoyerNom(p.get('nom')) || null, // nom vide -> nom d'origine
    couleur: lireCouleur(p.get('couleur')),
  }
}

// Met à jour nom= et couleur= dans la barre d'adresse sans recharger la page,
// pour que le lien copié montre exactement la démo personnalisée.
export function ecrireParametres({ nom, couleur }) {
  const p = new URLSearchParams(window.location.search)
  p.set('demo', '1')
  if (nom) p.set('nom', nom)
  else p.delete('nom')
  if (couleur) p.set('couleur', couleur.replace('#', ''))
  else p.delete('couleur')
  // URLSearchParams écrit les espaces « + » ; on préfère %20, comme dans les règles.
  const requete = p.toString().replace(/\+/g, '%20')
  window.history.replaceState(window.history.state, '', `?${requete}${window.location.hash}`)
}

// Le paramètre est lu une seule fois au chargement : la démo ne s'allume
// ni ne s'éteint pendant la visite.
// (typeof window : ce fichier est aussi chargé par les tests, hors navigateur.)
export const demo = lireParametres(typeof window === 'undefined' ? '' : window.location.search)
