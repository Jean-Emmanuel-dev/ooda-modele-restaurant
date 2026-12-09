import { useState } from 'react'
import { reservations, restaurant, textes } from '../donnees.js'
import { envoyerSurWhatsApp } from '../outils/envoi.js'
import { creneauxDuJour, dateLisible, ecrireDate, lireDate } from '../outils/creneaux.js'
import { messageReservation, nettoyer } from '../outils/messages.js'
import Champ from '../composants/Champ.jsx'
import { useIdentite } from '../demo/useIdentite.js'

export default function Reserver() {
  const { nom: nomRestaurant } = useIdentite()
  // Aujourd'hui et la date limite, calculés une seule fois à l'arrivée sur la page.
  const [{ aujourdhui, limite }] = useState(() => {
    const a = new Date()
    const l = new Date()
    l.setDate(l.getDate() + reservations.joursAvance)
    return { aujourdhui: a, limite: l }
  })

  const [date, setDate] = useState('')
  const [heureChoisie, setHeureChoisie] = useState('')
  const [personnes, setPersonnes] = useState(2)
  const [nom, setNom] = useState('')
  const [note, setNote] = useState('')
  const [erreurs, setErreurs] = useState({})

  const jour = lireDate(date)
  const creneaux = jour ? creneauxDuJour(jour) : []

  function valider(e) {
    e.preventDefault()
    const nouvelles = {}
    if (!jour) nouvelles.date = 'Choisissez une date.'
    else if (creneaux.length === 0) nouvelles.date = 'Ce jour-là, aucune table n’est disponible. Choisissez un autre jour.'
    if (jour && creneaux.length > 0 && !creneaux.some((c) => c.valeur === heureChoisie)) nouvelles.heure = 'Choisissez une heure.'
    if (!nettoyer(nom)) nouvelles.nom = 'Indiquez votre nom.'
    setErreurs(nouvelles)
    if (Object.keys(nouvelles).length > 0) return

    const libelle = creneaux.find((c) => c.valeur === heureChoisie).libelle
    envoyerSurWhatsApp(
      restaurant.whatsapp,
      messageReservation({ nomRestaurant, dateLisible: dateLisible(jour), heure: libelle, personnes, nom, note }),
    )
  }

  return (
    <div className="conteneur page page--etroite">
      <header className="page__entete">
        <h1>{textes.reserver.titre}</h1>
        <p>{textes.reserver.intro}</p>
      </header>

      <form className="bloc reservation" onSubmit={valider} noValidate>
        <div className="reservation__ligne">
          <Champ
            label="Date"
            name="date"
            type="date"
            valeur={date}
            min={ecrireDate(aujourdhui)}
            max={ecrireDate(limite)}
            onChange={(e) => {
              setDate(e.target.value)
              setHeureChoisie('')
              setErreurs((er) => ({ ...er, date: undefined, heure: undefined }))
            }}
            erreur={erreurs.date}
            aide={jour && creneaux.length === 0 ? 'Fermé ce jour-là.' : undefined}
          />

          <div className="champ">
            <span className="champ__label" id="personnes-titre">Personnes</span>
            <div className="quantite quantite--grand" role="group" aria-labelledby="personnes-titre">
              <button type="button" onClick={() => setPersonnes((p) => Math.max(1, p - 1))} aria-label="Une personne de moins">
                −
              </button>
              <span id="personnes" aria-live="polite">{personnes}</span>
              <button
                type="button"
                onClick={() => setPersonnes((p) => Math.min(reservations.maxPersonnes, p + 1))}
                aria-label="Une personne de plus"
              >
                +
              </button>
            </div>
            {personnes === reservations.maxPersonnes && (
              <p className="aide">Pour un groupe plus grand, appelez-nous au {restaurant.telephone}.</p>
            )}
          </div>
        </div>

        {/* Les heures n'apparaissent qu'une fois la date choisie */}
        {creneaux.length > 0 && (
          <fieldset className="champ">
            <legend>Heure</legend>
            <div className="creneaux">
              {creneaux.map((c) => (
                <label key={c.valeur} className="creneau">
                  <input
                    type="radio"
                    name="heure"
                    value={c.valeur}
                    checked={heureChoisie === c.valeur}
                    onChange={() => {
                      setHeureChoisie(c.valeur)
                      setErreurs((er) => ({ ...er, heure: undefined }))
                    }}
                  />
                  <span>{c.libelle}</span>
                </label>
              ))}
            </div>
            {erreurs.heure && <p className="champ__erreur">{erreurs.heure}</p>}
          </fieldset>
        )}

        <Champ
          label="Votre nom"
          name="nom"
          valeur={nom}
          max={60}
          autoComplete="name"
          onChange={(e) => {
            setNom(e.target.value)
            setErreurs((er) => ({ ...er, nom: undefined }))
          }}
          erreur={erreurs.nom}
        />
        <Champ
          label="Une précision ? (facultatif)"
          name="note"
          valeur={note}
          max={200}
          long
          onChange={(e) => setNote(e.target.value)}
          aide="Anniversaire, chaise bébé, terrasse…"
        />

        <button type="submit" className="bouton bouton--plein bouton--large">
          Envoyer la demande sur WhatsApp
        </button>
      </form>
    </div>
  )
}
