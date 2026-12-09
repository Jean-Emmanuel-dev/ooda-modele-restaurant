import { useEffect, useRef, useState } from 'react'
import { categories, photos, plats, textes } from '../donnees.js'
import { prix } from '../outils/format.js'
import Quantite from '../panier/Quantite.jsx'
import Photo from '../composants/Photo.jsx'

// Fait défiler jusqu'à une catégorie. On n'utilise pas href="#…" :
// avec HashRouter, le # sert déjà à choisir la page.
function allerA(id) {
  document.getElementById(`cat-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export default function Menu() {
  // On ne garde que les catégories qui ont au moins un plat.
  const avecPlats = categories.filter((c) => plats.some((p) => p.categorie === c.id))
  const [active, setActive] = useState(avecPlats[0]?.id)
  const barre = useRef(null)

  // « Scrollspy » : on regarde quelle catégorie passe au tiers haut de
  // l'écran, et on allume son onglet. IntersectionObserver ne coûte rien
  // pendant le défilement (c'est le navigateur qui fait le calcul).
  useEffect(() => {
    const observateur = new IntersectionObserver(
      (entrees) => {
        for (const e of entrees) {
          if (e.isIntersecting) setActive(e.target.id.replace('cat-', ''))
        }
      },
      { rootMargin: '-30% 0px -64% 0px' },
    )
    document.querySelectorAll('.menu-categorie').forEach((el) => observateur.observe(el))
    return () => observateur.disconnect()
  }, [])

  // L'onglet actif reste visible dans la barre qui défile de côté (téléphone).
  useEffect(() => {
    const bouton = barre.current?.querySelector('[aria-current="true"]')
    if (bouton) barre.current.scrollTo({ left: bouton.offsetLeft - 16, behavior: 'smooth' })
  }, [active])

  return (
    <div className="conteneur page">
      <header className="page__entete">
        <h1>{textes.menu.titre}</h1>
        <p>{textes.menu.intro}</p>
      </header>

      <nav className="onglets" aria-label="Catégories du menu" ref={barre}>
        {avecPlats.map((c) => (
          <button
            key={c.id}
            type="button"
            className="onglet"
            aria-current={active === c.id ? 'true' : undefined}
            onClick={() => {
              setActive(c.id)
              allerA(c.id)
            }}
          >
            {c.nom}
          </button>
        ))}
      </nav>

      {avecPlats.map((c) => (
        <section key={c.id} id={`cat-${c.id}`} className="menu-categorie">
          <h2>{c.nom}</h2>
          <ul className="menu-liste">
            {plats
              .filter((p) => p.categorie === c.id)
              .map((plat) => {
                const photo = plat.photo ? photos[plat.photo] : null
                return (
                  <li key={plat.id} className={`menu-plat${plat.disponible ? '' : ' menu-plat--epuise'}`}>
                    {photo && (
                      <Photo
                        className="menu-plat__photo"
                        src={photo.src}
                        alt={photo.alt}
                        loading="lazy"
                        width="800"
                        height="600"
                      />
                    )}
                    <div className="menu-plat__texte">
                      <h3>{plat.nom}</h3>
                      <p>{plat.description}</p>
                    </div>
                    <div className="menu-plat__droite">
                      <span className="menu-plat__prix">{prix(plat.prix)}</span>
                      <Quantite plat={plat} />
                    </div>
                  </li>
                )
              })}
          </ul>
        </section>
      ))}
    </div>
  )
}
