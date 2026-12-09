import { categories, photos, plats, textes } from '../donnees.js'
import { prix } from '../outils/format.js'
import Quantite from '../panier/Quantite.jsx'

// Fait défiler jusqu'à une catégorie. On n'utilise pas href="#…" :
// avec HashRouter, le # sert déjà à choisir la page.
function allerA(id) {
  document.getElementById(`cat-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export default function Menu() {
  // On ne garde que les catégories qui ont au moins un plat.
  const avecPlats = categories.filter((c) => plats.some((p) => p.categorie === c.id))

  return (
    <div className="conteneur page">
      <header className="page__entete">
        <h1>{textes.menu.titre}</h1>
        <p>{textes.menu.intro}</p>
      </header>

      <nav className="onglets" aria-label="Catégories du menu">
        {avecPlats.map((c) => (
          <button key={c.id} type="button" className="onglet" onClick={() => allerA(c.id)}>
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
                      <img
                        className="menu-plat__photo"
                        src={photo.src}
                        alt={photo.alt}
                        loading="lazy"
                        decoding="async"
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
