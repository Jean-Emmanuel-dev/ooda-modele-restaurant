import { useState } from 'react'
import { Link } from 'react-router-dom'
import { restaurant, services, textes } from '../donnees.js'
import { envoyerSurWhatsApp } from '../outils/envoi.js'
import { prix } from '../outils/format.js'
import { MODES, messageCommande, nettoyer } from '../outils/messages.js'
import { usePanier } from '../panier/usePanier.js'
import { useIdentite } from '../demo/useIdentite.js'
import Quantite from '../panier/Quantite.jsx'
import Champ from '../composants/Champ.jsx'

export default function Commande() {
  const panier = usePanier()
  const { nom: nomRestaurant } = useIdentite()

  // Les modes proposés viennent de donnees.js (services).
  const modes = Object.keys(MODES).filter((m) => services[m])
  const [mode, setMode] = useState(modes[0])
  const [champs, setChamps] = useState({ nom: '', adresse: '', heure: '', note: '' })
  const [erreurs, setErreurs] = useState({})

  const frais = mode === 'livraison' ? services.fraisLivraison : 0
  const total = panier.total + frais

  // Met à jour un champ et efface son erreur dès que le client corrige.
  function changer(e) {
    const { name, value } = e.target
    setChamps((c) => ({ ...c, [name]: value }))
    setErreurs((er) => ({ ...er, [name]: undefined }))
  }

  function valider(e) {
    e.preventDefault()
    const nouvelles = {}
    if (!nettoyer(champs.nom)) nouvelles.nom = 'Indiquez votre nom.'
    if (mode === 'livraison' && !nettoyer(champs.adresse)) nouvelles.adresse = 'Indiquez l’adresse de livraison.'
    setErreurs(nouvelles)
    if (Object.keys(nouvelles).length > 0) return

    envoyerSurWhatsApp(restaurant.whatsapp, message)
  }

  const message = messageCommande({ nomRestaurant, lignes: panier.lignes, mode, fraisLivraison: frais, total, ...champs })

  if (panier.nombre === 0) {
    return (
      <div className="conteneur page page--etroite">
        <header className="page__entete">
          <h1>{textes.commande.titre}</h1>
          <p>{textes.commande.panierVide}</p>
        </header>
        <Link to="/menu" className="bouton bouton--plein">
          Voir le menu
        </Link>
      </div>
    )
  }

  return (
    <div className="conteneur page">
      <header className="page__entete">
        <h1>{textes.commande.titre}</h1>
        <p>{textes.commande.intro}</p>
      </header>

      <form className="commande" onSubmit={valider} noValidate>
        {/* ---------- Colonne gauche : le panier et les infos ---------- */}
        <div className="commande__gauche">
          <section className="bloc">
            <h2 className="bloc__titre">Vos plats</h2>
            <ul className="panier-liste">
              {panier.lignes.map((l) => (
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
            <Link to="/menu" className="bouton bouton--lien">
              Ajouter d’autres plats
            </Link>
          </section>

          <fieldset className="bloc">
            <legend className="bloc__titre">Comment voulez-vous manger ?</legend>
            <div className="choix">
              {modes.map((m) => (
                <label key={m} className="choix__option">
                  <input type="radio" name="mode" value={m} checked={mode === m} onChange={() => setMode(m)} />
                  <span>{MODES[m]}</span>
                </label>
              ))}
            </div>
            {mode === 'livraison' && (
              <p className="aide">
                Livraison à {services.zoneLivraison}
                {services.fraisLivraison > 0 ? ` · ${prix(services.fraisLivraison)}` : ' · offerte'}
              </p>
            )}
          </fieldset>

          <fieldset className="bloc">
            <legend className="bloc__titre">Vos informations</legend>
            <Champ label="Votre nom" name="nom" valeur={champs.nom} onChange={changer} erreur={erreurs.nom} max={60} autoComplete="name" />
            {mode === 'livraison' && (
              <Champ
                label="Adresse de livraison"
                name="adresse"
                valeur={champs.adresse}
                onChange={changer}
                erreur={erreurs.adresse}
                max={200}
                aide="Quartier, rue, un repère (pharmacie, école…)"
                autoComplete="street-address"
              />
            )}
            <Champ label="Heure souhaitée (facultatif)" name="heure" valeur={champs.heure} onChange={changer} max={40} aide="Exemple : 13 h. Vide = dès que possible." />
            <Champ label="Une précision ? (facultatif)" name="note" valeur={champs.note} onChange={changer} max={200} long aide="Sans piment, couverts en plus…" />
          </fieldset>
        </div>

        {/* ---------- Colonne droite : le récapitulatif et l'envoi ---------- */}
        <aside className="commande__droite">
          <div className="recap">
            <dl className="recap__totaux">
              <div>
                <dt>Plats</dt>
                <dd>{prix(panier.total)}</dd>
              </div>
              {mode === 'livraison' && (
                <div>
                  <dt>Livraison</dt>
                  <dd>{frais > 0 ? prix(frais) : 'Offerte'}</dd>
                </div>
              )}
              <div className="recap__total">
                <dt>Total</dt>
                <dd>{prix(total)}</dd>
              </div>
            </dl>

            <p className="recap__etiquette">Le message qui sera envoyé</p>
            {/* React affiche ce texte tel quel : rien de ce que tape le client
                ne peut devenir du code. */}
            <pre className="recap__message">{message}</pre>

            <button type="submit" className="bouton bouton--plein bouton--large">
              Envoyer sur WhatsApp
            </button>
            <p className="aide">Le paiement se fait à la livraison ou au restaurant.</p>
          </div>
        </aside>
      </form>
    </div>
  )
}
