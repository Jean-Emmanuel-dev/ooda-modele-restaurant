import { useEffect, useMemo, useState } from 'react'
import { photos, restaurant } from '../donnees.js'
import { demo } from './parametres.js'
import { IdentiteContexte } from './useIdentite.js'

// Fournit le nom, la couleur et la photo d'accueil à tout le site.
export function IdentiteFournisseur({ children }) {
  // Valeurs de départ : celles de l'adresse en démo, sinon celles de donnees.js
  const [nom, setNom] = useState(demo.nom || restaurant.nom)
  const [couleur, setCouleur] = useState(demo.couleur || restaurant.couleur)
  // Photo choisie dans le panneau : une adresse « blob: » qui n'existe
  // que dans ce navigateur. Rien n'est envoyé sur Internet.
  const [photoPerso, setPhotoPerso] = useState(null)

  // Quand on change de photo, on libère l'ancienne de la mémoire.
  useEffect(() => {
    return () => {
      if (photoPerso) URL.revokeObjectURL(photoPerso)
    }
  }, [photoPerso])

  const valeur = useMemo(
    () => ({
      estDemo: demo.actif,
      nom,
      couleur,
      photoAccueil: photoPerso
        ? { src: photoPerso, alt: `Photo d’accueil de ${nom}` }
        : photos.accueil,
      photoPerso: Boolean(photoPerso),
      // Ces fonctions ne servent que dans le panneau de démo
      setNom,
      setCouleur,
      setPhotoPerso,
    }),
    [nom, couleur, photoPerso],
  )

  return <IdentiteContexte.Provider value={valeur}>{children}</IdentiteContexte.Provider>
}
