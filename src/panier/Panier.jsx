import { useEffect, useMemo, useState } from 'react'
import { plats } from '../donnees.js'
import { PanierContexte } from './usePanier.js'

// ---------------------------------------------------------------------
// Le panier est partagé par toutes les pages grâce à un « contexte » React :
// le composant <PanierFournisseur> garde le panier, et n'importe quelle
// page peut le lire ou le modifier avec usePanier().
//
// On garde seulement { idDuPlat: quantité }. Les noms et les prix sont
// relus dans donnees.js : si un prix change, le panier suit.
// ---------------------------------------------------------------------

const CLE_STOCKAGE = 'panier-restaurant'

// Lit le panier enregistré dans le navigateur (s'il existe).
// try/catch : en navigation privée, le stockage peut être interdit.
function lirePanier() {
  try {
    const brut = JSON.parse(localStorage.getItem(CLE_STOCKAGE) || '{}')
    const propre = {}
    for (const [id, qte] of Object.entries(brut)) {
      const plat = plats.find((p) => p.id === id)
      // On ignore les plats disparus du menu ou devenus épuisés.
      if (plat && plat.disponible && Number.isInteger(qte) && qte > 0) propre[id] = Math.min(qte, 20)
    }
    return propre
  } catch {
    return {}
  }
}

export function PanierFournisseur({ children }) {
  const [quantites, setQuantites] = useState(lirePanier)

  // À chaque changement, on enregistre le panier dans le navigateur.
  useEffect(() => {
    try {
      localStorage.setItem(CLE_STOCKAGE, JSON.stringify(quantites))
    } catch {
      /* stockage indisponible : le panier marche quand même, sans mémoire */
    }
  }, [quantites])

  const valeur = useMemo(() => {
    // Les lignes du panier, avec le plat complet et le sous-total.
    const lignes = Object.entries(quantites).map(([id, quantite]) => {
      const plat = plats.find((p) => p.id === id)
      return { plat, quantite, sousTotal: plat.prix * quantite }
    })
    return {
      lignes,
      nombre: lignes.reduce((n, l) => n + l.quantite, 0),
      total: lignes.reduce((t, l) => t + l.sousTotal, 0),
      quantite: (id) => quantites[id] || 0,
      // Change la quantité d'un plat de +1 ou -1 (entre 0 et 20).
      modifier: (id, ecart) =>
        setQuantites((avant) => {
          const nouvelle = Math.max(0, Math.min(20, (avant[id] || 0) + ecart))
          const suite = { ...avant, [id]: nouvelle }
          if (nouvelle === 0) delete suite[id]
          return suite
        }),
      vider: () => setQuantites({}),
    }
  }, [quantites])

  return <PanierContexte.Provider value={valeur}>{children}</PanierContexte.Provider>
}
