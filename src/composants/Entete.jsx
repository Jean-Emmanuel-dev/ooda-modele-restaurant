import { Link, NavLink } from 'react-router-dom'
import { useIdentite } from '../demo/useIdentite.js'
import { Suspense } from 'react'
import { chargerPage } from '../outils/chargerPage.js'

// Le bandeau de démo n'est téléchargé qu'avec ?demo=1
const BandeauDemo = chargerPage(() => import('../demo/BandeauDemo.jsx'))

const liens = [
  { vers: '/menu', texte: 'Menu' },
  { vers: '/reserver', texte: 'Réserver' },
  { vers: '/galerie', texte: 'Galerie' },
  { vers: '/contact', texte: 'Contact' },
]

// L'en-tête : le nom, les liens et le bouton Commander.
// Pas de menu burger : sur ordinateur les liens sont en ligne ;
// sur téléphone, ils passent sur une 2e ligne qu'on fait glisser.
export default function Entete() {
  const { nom, estDemo } = useIdentite()
  return (
    <header className="entete">
      {/* Le bandeau « Démo Ooda » n'existe qu'avec ?demo=1 dans l'adresse */}
      {estDemo && (
        <Suspense fallback={<div className="bandeau-demo-place" />}>
          <BandeauDemo />
        </Suspense>
      )}
      <div className="entete__barre conteneur">
        <Link to="/" className="entete__nom">
          {nom}
        </Link>
        <nav className="entete__nav" aria-label="Pages du site">
          {liens.map((lien) => (
            <NavLink key={lien.vers} to={lien.vers} className="entete__lien">
              {lien.texte}
            </NavLink>
          ))}
        </nav>
        <Link to="/commande" className="bouton bouton--plein bouton--petit">
          Commander
        </Link>
      </div>
    </header>
  )
}
