import { useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { prix } from '../outils/format.js'
import { usePanier } from './usePanier.js'
import Quantite from './Quantite.jsx'

// La barre en bas de l'écran (dès qu'il y a un plat) et le tiroir du panier.
// Un clic sur la barre ouvre le tiroir : on voit et on modifie son panier
// sans quitter la page. On la cache sur la page Commande.
export default function BarrePanier() {
  const { nombre, total, lignes } = usePanier()
  const { pathname } = useLocation()
  const tiroir = useRef(null)

  // Panier vidé depuis le tiroir : on le referme.
  useEffect(() => {
    if (nombre === 0 && tiroir.current?.open) tiroir.current.close()
  }, [nombre])

  // On change de page (par ex. « Finaliser la commande ») : on referme.
  useEffect(() => {
    if (tiroir.current?.open) tiroir.current.close()
  }, [pathname])

  if (nombre === 0 || pathname === '/commande') return null

  return (
    <>
      {/* Espace vide : la barre fixe ne cache pas le bas du pied de page */}
      <div className="barre-panier__espace" aria-hidden="true" />
      <div className="barre-panier">
        <button type="button" className="barre-panier__lien" onClick={() => tiroir.current.showModal()}>
          <span>
            {/* key={nombre} : le compteur « saute » à chaque plat ajouté */}
            <span key={nombre} className="barre-panier__nombre">
              {nombre}
            </span>{' '}
            {nombre > 1 ? 'plats' : 'plat'} · {prix(total)}
          </span>
          <span className="barre-panier__action">
            <span className="barre-panier__long">Voir le panier</span>
            <span className="barre-panier__court">Panier</span> ↑
          </span>
        </button>
      </div>

      <dialog
        ref={tiroir}
        className="tiroir"
        aria-labelledby="tiroir-titre"
        onClick={(e) => e.target === e.currentTarget && tiroir.current.close()}
      >
        <div className="tiroir__poignee" aria-hidden="true" />
        <div className="tiroir__haut">
          <h2 id="tiroir-titre">Votre panier</h2>
          <button type="button" className="tiroir__fermer" onClick={() => tiroir.current.close()} aria-label="Fermer le panier">
            ×
          </button>
        </div>
        <ul className="panier-liste tiroir__liste">
          {lignes.map((l) => (
            <li key={l.plat.id}>
              <div>
                <p className="panier-liste__nom">{l.plat.nom}</p>
                <p className="panier-liste__prix">{prix(l.plat.prix)} l’unité</p>
              </div>
              <Quantite plat={l.plat} />
              <span className="panier-liste__total">{prix(l.sousTotal)}</span>
            </li>
          ))}
        </ul>
        <div className="tiroir__bas">
          <p className="tiroir__total">
            <span>Total</span>
            <span>{prix(total)}</span>
          </p>
          <Link to="/commande" className="bouton bouton--plein bouton--large">
            Finaliser la commande
          </Link>
          <button type="button" className="bouton bouton--lien" onClick={() => tiroir.current.close()}>
            Continuer à choisir
          </button>
        </div>
      </dialog>
    </>
  )
}
