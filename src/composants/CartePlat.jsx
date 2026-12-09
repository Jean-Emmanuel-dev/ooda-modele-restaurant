import { photos } from '../donnees.js'
import { prix } from '../outils/format.js'
import Quantite from '../panier/Quantite.jsx'
import Photo from './Photo.jsx'

// Une carte de plat : photo, nom, description, prix et bouton Ajouter.
// Si le plat est épuisé, on le montre quand même, grisé, avec une étiquette.
export default function CartePlat({ plat }) {
  const photo = plat.photo ? photos[plat.photo] : null
  return (
    <article className={`carte-plat${plat.disponible ? '' : ' carte-plat--epuise'}`}>
      <div className="carte-plat__image">
        {photo && (
          <Photo src={photo.src} alt={photo.alt} loading="lazy" width="800" height="600" />
        )}
        {!plat.disponible && <span className="etiquette">Épuisé aujourd’hui</span>}
      </div>
      <div className="carte-plat__texte">
        <h3>{plat.nom}</h3>
        <p>{plat.description}</p>
        <div className="carte-plat__bas">
          <p className="carte-plat__prix">{prix(plat.prix)}</p>
          <Quantite plat={plat} />
        </div>
      </div>
    </article>
  )
}
