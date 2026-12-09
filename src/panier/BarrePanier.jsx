import { Link, useLocation } from 'react-router-dom'
import { prix } from '../outils/format.js'
import { usePanier } from './usePanier.js'

// Petite barre en bas de l'écran dès qu'il y a un plat dans le panier.
// On la cache sur la page Commande, où le panier est déjà affiché.
export default function BarrePanier() {
  const { nombre, total } = usePanier()
  const { pathname } = useLocation()

  if (nombre === 0 || pathname === '/commande') return null

  return (
    <>
    {/* Espace vide : la barre fixe ne cache pas le bas du pied de page */}
    <div className="barre-panier__espace" aria-hidden="true" />
    <div className="barre-panier">
      <Link to="/commande" className="barre-panier__lien">
        <span>
          {nombre} {nombre > 1 ? 'plats' : 'plat'} · {prix(total)}
        </span>
        <span className="barre-panier__action">
          <span className="barre-panier__long">Voir la commande</span>
          <span className="barre-panier__court">Commander</span> →
        </span>
      </Link>
    </div>
    </>
  )
}
