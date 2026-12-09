import { Link } from 'react-router-dom'
import { photos, plats, restaurant, services, textes } from '../donnees.js'
import { etatOuverture } from '../outils/format.js'
import { useIdentite } from '../demo/useIdentite.js'
import LienWhatsApp from '../composants/LienWhatsApp.jsx'
import CartePlat from '../composants/CartePlat.jsx'
import { useApparition } from '../outils/useApparition.js'
import '../styles/accueil.css'
import Photo from '../composants/Photo.jsx'

export default function Accueil() {
  const t = textes.accueil
  // Fait apparaître doucement les blocs marqués data-apparait
  useApparition()
  // En démo, le nom et la photo d'accueil peuvent être changés
  const { nom, photoAccueil, photoPerso } = useIdentite()
  const etat = etatOuverture()
  const platsDuMoment = plats.filter((p) => p.duMoment)

  // Les services proposés, écrits en toutes lettres (aucun chiffre inventé).
  const listeServices = [
    services.surPlace && 'Sur place',
    services.aEmporter && 'À emporter',
    services.livraison && `Livraison à ${services.zoneLivraison}`,
  ].filter(Boolean)

  return (
    <>
      {/* ---------- 1. Grande image et accroche ---------- */}
      <section className="une">
        <div className="une__texte">
          <p className="surtitre une__anim" style={{ '--retard': '0ms' }}>
            <span className={`pastille${etat.ouvert ? ' pastille--ouvert' : ''}`} aria-hidden="true" />
            {etat.phrase} · {t.surtitre}
          </p>
          {/* Le titre n'est pas animé : il s'affiche dès la première image */}
          <h1 className="une__titre">
            {t.titre}
          </h1>
          <p className="une__intro une__anim" style={{ '--retard': '160ms' }}>
            {t.intro}
          </p>
          <div className="une__boutons une__anim" style={{ '--retard': '240ms' }}>
            <Link to="/commande" className="bouton bouton--plein">
              {t.boutonCommander}
            </Link>
            <Link to="/menu" className="bouton bouton--lien">
              {t.boutonMenu}
            </Link>
          </div>
        </div>

        <figure className="une__photo">
          <img
            src={photoAccueil.src}
            // srcSet + sizes : le navigateur choisit lui-même la version
            // légère (800 px) sur téléphone et la grande (1440 px) ailleurs.
            srcSet={
              photoAccueil.srcPetit
                ? `${photoAccueil.srcPetit} 800w, ${photoAccueil.src} 1440w`
                : undefined
            }
            sizes="(min-width: 900px) 50vw, 100vw"
            alt={photoAccueil.alt}
            width="1440"
            height="810"
            fetchPriority="high"
            decoding="async"
          />
          {/* La légende décrit la photo d'origine : on la cache si le client a mis la sienne */}
          {!photoPerso && <figcaption>{t.legendePhoto}</figcaption>}
        </figure>
      </section>

      {/* ---------- 2. Ambiance ---------- */}
      <section className="ambiance conteneur" data-apparait>
        <h2 className="ambiance__titre">{textes.ambiance.titre}</h2>
        <div className="ambiance__droite">
          <p>{textes.ambiance.texte}</p>
          <ul className="ambiance__services">
            {listeServices.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- 3. Plats du moment ---------- */}
      <section className="moment">
        <div className="conteneur moment__entete" data-apparait>
          <div>
            <h2>{textes.platsDuMoment.titre}</h2>
            <p>{textes.platsDuMoment.texte}</p>
          </div>
          <Link to="/menu" className="bouton bouton--lien">
            Tout le menu
          </Link>
        </div>
        {/* Sur téléphone, cette liste défile de côté avec le doigt. */}
        <div className="moment__liste" data-apparait>
          {platsDuMoment.map((plat) => (
            <CartePlat key={plat.id} plat={plat} />
          ))}
        </div>
        <div className="conteneur moment__action">
          <Link to="/commande" className="bouton bouton--plein">
            {t.boutonCommander}
          </Link>
        </div>
      </section>

      {/* ---------- 4. Histoire ---------- */}
      <section className="histoire conteneur" data-apparait>
        <Photo
          className="histoire__photo"
          src={photos.maquis.src}
          alt={photos.maquis.alt}
          loading="lazy"
          decoding="async"
          width="1100"
          height="734"
        />
        <div className="histoire__texte">
          <h2>{textes.histoire.titre}</h2>
          <p>{textes.histoire.court}</p>
          <Link to="/galerie" className="bouton bouton--lien">
            Lire la suite et voir la galerie
          </Link>
        </div>
      </section>

      {/* ---------- 5. Venir nous voir ---------- */}
      <section className="venir" data-apparait>
        <div className="conteneur venir__grille">
          <div>
            <h2>Venir nous voir</h2>
            <p>{restaurant.adresse}</p>
          </div>
          <div className="venir__boutons">
            <Link to="/reserver" className="bouton bouton--clair">
              Réserver une table
            </Link>
            <LienWhatsApp className="bouton bouton--contour-clair" message={`Bonjour ${nom}, `}>
              Écrire sur WhatsApp
            </LienWhatsApp>
          </div>
        </div>
      </section>
    </>
  )
}
