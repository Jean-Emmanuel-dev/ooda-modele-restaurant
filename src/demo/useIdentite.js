import { createContext, useContext } from 'react'

// L'« identité » affichée : nom, couleur et photo d'accueil.
// Sur le vrai site, ce sont celles de donnees.js.
// En démo, elles viennent de l'adresse ou du panneau de personnalisation.
export const IdentiteContexte = createContext(null)

export function useIdentite() {
  return useContext(IdentiteContexte)
}
