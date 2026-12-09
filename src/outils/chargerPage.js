import { lazy } from 'react'

// Comme React.lazy, avec une sécurité en plus.
//
// Le problème : quelqu'un a le site ouvert, et on publie une nouvelle
// version. Les fichiers de l'ancienne version sont remplacés. Quand cette
// personne change de page, son navigateur demande un fichier qui n'existe
// plus : la page resterait blanche.
//
// La solution : si le téléchargement échoue, on recharge la page une fois
// (elle prend alors la nouvelle version). Le drapeau dans sessionStorage
// évite de recharger en boucle si le réseau est vraiment coupé.
const CLE = 'rechargement-apres-mise-a-jour'

export function chargerPage(importer) {
  return lazy(() =>
    importer()
      .then((module) => {
        try {
          sessionStorage.removeItem(CLE)
        } catch {
          /* stockage indisponible : sans importance */
        }
        return module
      })
      .catch((erreur) => {
        let dejaRecharge = false
        try {
          dejaRecharge = sessionStorage.getItem(CLE) === '1'
          if (!dejaRecharge) sessionStorage.setItem(CLE, '1')
        } catch {
          dejaRecharge = true // sans stockage, on ne prend pas le risque d'une boucle
        }
        if (!dejaRecharge) {
          window.location.reload()
          return new Promise(() => {}) // on attend le rechargement
        }
        throw erreur
      }),
  )
}
