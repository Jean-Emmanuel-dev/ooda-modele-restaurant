import { Link } from 'react-router-dom'
import { horaires, photos, restaurant } from '../donnees.js'
import { heure } from '../outils/format.js'
import { useIdentite } from '../demo/useIdentite.js'
import LienWhatsApp from './LienWhatsApp.jsx'

export default function PiedDePage() {
  const { nom } = useIdentite()
  return (
    <footer className="pied">
      <div className="conteneur pied__grille">
        <div>
          <p className="pied__nom">{nom}</p>
          <p>{restaurant.adresse}</p>
          <p>
            <a href={`tel:${restaurant.telephone.replace(/\s/g, '')}`}>{restaurant.telephone}</a>
          </p>
          <p>
            <LienWhatsApp message={`Bonjour ${nom}, `}>Écrire sur WhatsApp</LienWhatsApp>
          </p>
        </div>

        <div>
          <p className="pied__titre">Horaires</p>
          <ul className="pied__horaires">
            {horaires.map((h) => (
              <li key={h.jour}>
                <span>{h.nom}</span>
                <span>{h.ouverture ? `${heure(h.ouverture)} – ${heure(h.fermeture)}` : 'Fermé'}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="pied__titre">Pages</p>
          <ul className="pied__liens">
            <li><Link to="/menu">Menu</Link></li>
            <li><Link to="/commande">Commander</Link></li>
            <li><Link to="/reserver">Réserver</Link></li>
            <li><Link to="/galerie">Galerie et histoire</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>
      </div>

      {/* Les licences CC BY et CC BY-SA obligent à citer l'auteur et la source. */}
      <details className="conteneur pied__credits">
        <summary>Crédits photos</summary>
        <ul>
          {Object.values(photos).map((p) => (
            <li key={p.source}>
              <a href={p.source} target="_blank" rel="noreferrer">{p.alt}</a> — {p.auteur}, {p.licence}, Wikimedia Commons
            </li>
          ))}
        </ul>
      </details>
    </footer>
  )
}
