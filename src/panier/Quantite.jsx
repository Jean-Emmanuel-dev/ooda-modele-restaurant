import { usePanier } from './usePanier.js'

// Le bouton « Ajouter », qui devient « − 2 + » une fois le plat ajouté.
export default function Quantite({ plat }) {
  const panier = usePanier()
  const qte = panier.quantite(plat.id)

  if (!plat.disponible) {
    return <span className="quantite__epuise">Épuisé</span>
  }

  if (qte === 0) {
    return (
      <button type="button" className="bouton bouton--contour bouton--petit" onClick={() => panier.modifier(plat.id, 1)}>
        Ajouter
      </button>
    )
  }

  return (
    <div className="quantite" role="group" aria-label={`Quantité de ${plat.nom}`}>
      <button type="button" onClick={() => panier.modifier(plat.id, -1)} aria-label={`Retirer un ${plat.nom}`}>
        −
      </button>
      {/* key={qte} : le chiffre rejoue une petite animation à chaque changement */}
      <span key={qte} className="quantite__chiffre" aria-live="polite">
        {qte}
      </span>
      <button type="button" onClick={() => panier.modifier(plat.id, 1)} aria-label={`Ajouter un ${plat.nom}`}>
        +
      </button>
    </div>
  )
}
