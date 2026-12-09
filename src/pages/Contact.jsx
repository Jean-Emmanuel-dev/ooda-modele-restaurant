import { useState } from 'react'
import { horaires, restaurant, textes } from '../donnees.js'
import { etatOuverture, heure } from '../outils/format.js'
import { useIdentite } from '../demo/useIdentite.js'
import LienWhatsApp from '../composants/LienWhatsApp.jsx'

export default function Contact() {
  const { nom } = useIdentite()
  // La date est lue une seule fois, à l'arrivée sur la page.
  const [maintenant] = useState(() => new Date())
  const aujourdhui = maintenant.getDay()
  const etat = etatOuverture(maintenant)
  const adresse = encodeURIComponent(restaurant.adresse)

  return (
    <div className="conteneur page">
      <header className="page__entete">
        <h1>{textes.contact.titre}</h1>
        <p>{textes.contact.intro}</p>
      </header>

      <div className="contact">
        <div className="contact__infos">
          <section className="bloc">
            <h2 className="bloc__titre">Adresse</h2>
            <p className="contact__adresse">{restaurant.adresse}</p>
            <div className="contact__boutons">
              <LienWhatsApp className="bouton bouton--plein" message={`Bonjour ${nom}, `}>
                Écrire sur WhatsApp
              </LienWhatsApp>
              <a className="bouton bouton--contour" href={`tel:${restaurant.telephone.replace(/\s/g, '')}`}>
                Appeler
              </a>
              <a
                className="bouton bouton--lien"
                href={`https://www.google.com/maps/dir/?api=1&destination=${adresse}`}
                target="_blank"
                rel="noreferrer"
              >
                Itinéraire
              </a>
            </div>
          </section>

          <section className="bloc">
            <h2 className="bloc__titre">Horaires</h2>
            <p className="contact__etat">{etat.phrase}</p>
            <ul className="horaires">
              {horaires.map((h) => (
                <li key={h.jour} className={h.jour === aujourdhui ? 'horaires__aujourdhui' : ''}>
                  <span>{h.nom}</span>
                  <span>{h.ouverture ? `${heure(h.ouverture)} – ${heure(h.fermeture)}` : 'Fermé'}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Le plan Google Maps : aucune clé nécessaire. loading="lazy" ne le
            charge que lorsqu'il approche de l'écran (plus léger sur téléphone). */}
        <div className="contact__plan">
          <iframe
            title={`Plan d’accès : ${restaurant.adresse}`}
            src={`https://www.google.com/maps?q=${adresse}&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </div>
  )
}
