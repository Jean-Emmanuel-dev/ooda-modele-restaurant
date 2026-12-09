import { useRef, useState } from 'react'
import { galerie, photos, textes } from '../donnees.js'
import Photo from '../composants/Photo.jsx'

export default function Galerie() {
  const liste = galerie.map((cle) => photos[cle]).filter(Boolean)
  const [ouverte, setOuverte] = useState(null)
  const fenetre = useRef(null)

  // <dialog> est fourni par le navigateur : il gère la touche Échap
  // et le focus sans aucune bibliothèque.
  function ouvrir(photo) {
    setOuverte(photo)
    fenetre.current?.showModal()
  }

  return (
    <div className="page">
      <section className="conteneur histoire-page">
        <h1>{textes.galerie.titre}</h1>
        <div className="histoire-page__texte">
          {textes.histoire.long.map((paragraphe) => (
            <p key={paragraphe}>{paragraphe}</p>
          ))}
        </div>
      </section>

      <section className="conteneur" aria-label="Photos">
        <ul className="galerie">
          {liste.map((photo, i) => (
            <li key={photo.src} className={i % 3 === 0 ? 'galerie__grande' : ''}>
              <button type="button" className="galerie__bouton" onClick={() => ouvrir(photo)}>
                <Photo src={photo.src} alt={photo.alt} loading="lazy" width="800" height="600" />
              </button>
            </li>
          ))}
        </ul>
      </section>

      <dialog
        ref={fenetre}
        className="visionneuse"
        onClose={() => setOuverte(null)}
        // Un clic à côté de l'image ferme la fenêtre
        onClick={(e) => e.target === e.currentTarget && fenetre.current.close()}
      >
        {ouverte && (
          <figure>
            <img src={ouverte.src} alt={ouverte.alt} />
            <figcaption>
              {ouverte.alt} · Photo {ouverte.auteur}, {ouverte.licence}
            </figcaption>
          </figure>
        )}
        <button type="button" className="visionneuse__fermer" onClick={() => fenetre.current.close()} aria-label="Fermer">
          ×
        </button>
      </dialog>
    </div>
  )
}
