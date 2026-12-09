import { createContext, useContext } from 'react'

// Le « canal » du panier. <PanierFournisseur> (Panier.jsx) le remplit,
// et chaque composant le lit avec usePanier().
export const PanierContexte = createContext(null)

export function usePanier() {
  return useContext(PanierContexte)
}
