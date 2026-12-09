import { useEffect, useRef, useState } from 'react'
import { restaurant } from '../donnees.js'
import { contraste } from '../outils/couleur.js'
import { jeVeuxCeSite } from './jeVeuxCeSite.js'
import { NOM_MAX, ecrireParametres, lireCouleur, nettoyerNom } from './parametres.js'
import { useIdentite } from './useIdentite.js'
import './demo.css'

// Couleurs proposées en un clic (la première est celle d'origine).
const SUGGESTIONS = [restaurant.couleur, '#C2410C', '#9F1239', '#7C2D12', '#1D4ED8', '#0F766E', '#6D28D9', '#111827', '#EAB308']

// Taille maximale de la photo choisie : 10 Mo.
const PHOTO_MAX = 10 * 1024 * 1024

export default function BandeauDemo() {
  const identite = useIdentite()
  const { nom, couleur, setNom, setCouleur, setPhotoPerso, photoPerso } = identite
  const panneau = useRef(null)

  // Ce que la personne tape dans les champs (peut être vide ou invalide
  // pendant la saisie ; le site, lui, n'utilise que des valeurs propres).
  const [nomTape, setNomTape] = useState(nom === restaurant.nom ? '' : nom)
  const [hexTape, setHexTape] = useState(couleur.replace('#', ''))
  const [erreurPhoto, setErreurPhoto] = useState('')
  const [copie, setCopie] = useState(false)

  // À chaque changement, on réécrit l'adresse : le lien copié montre la démo telle quelle.
  useEffect(() => {
    ecrireParametres({
      nom: nom !== restaurant.nom ? nom : null,
      couleur: couleur !== restaurant.couleur ? couleur : null,
    })
  }, [nom, couleur])

  function changerNom(valeur) {
    setNomTape(valeur)
    setNom(nettoyerNom(valeur) || restaurant.nom) // nom vide -> nom d'origine
  }

  function changerCouleur(hex) {
    setHexTape(hex.replace('#', '').toUpperCase())
    const propre = lireCouleur(hex.replace('#', ''))
    if (propre) setCouleur(propre)
  }

  function changerPhoto(e) {
    const fichier = e.target.files?.[0]
    e.target.value = '' // permet de rechoisir le même fichier
    if (!fichier) return
    if (!fichier.type.startsWith('image/')) return setErreurPhoto('Choisissez une image (JPG, PNG ou WebP).')
    if (fichier.size > PHOTO_MAX) return setErreurPhoto('Image trop lourde : 10 Mo maximum.')
    setErreurPhoto('')
    // createObjectURL crée une adresse locale vers le fichier : il ne quitte pas le téléphone.
    setPhotoPerso(URL.createObjectURL(fichier))
  }

  async function copierLien() {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopie(true)
      setTimeout(() => setCopie(false), 2000)
    } catch {
      window.prompt('Copiez ce lien :', window.location.href)
    }
  }

  function toutRemettre() {
    changerNom('')
    changerCouleur(restaurant.couleur)
    setPhotoPerso(null)
    setErreurPhoto('')
  }

  const hexValide = Boolean(lireCouleur(hexTape))

  return (
    <>
      <div className="bandeau-demo">
        <p className="bandeau-demo__texte">
          <strong>Démo Ooda</strong>
          <span className="bandeau-demo__detail"> · Modèle Restaurant, à votre nom et à votre couleur</span>
        </p>
        <div className="bandeau-demo__boutons">
          <button type="button" className="bandeau-demo__bouton" onClick={() => panneau.current.showModal()}>
            Personnaliser
          </button>
          <button
            type="button"
            className="bandeau-demo__bouton bandeau-demo__bouton--fort"
            onClick={() => jeVeuxCeSite(nom, couleur)}
          >
            Je veux ce site
          </button>
        </div>
      </div>

      {/* Le panneau de personnalisation (un <dialog> natif) */}
      <dialog
        ref={panneau}
        className="panneau-demo"
        aria-labelledby="panneau-titre"
        onClick={(e) => e.target === e.currentTarget && panneau.current.close()}
      >
        <div className="panneau-demo__interieur">
          <div className="panneau-demo__haut">
            <h2 id="panneau-titre">Personnaliser la démo</h2>
            <button type="button" className="panneau-demo__fermer" onClick={() => panneau.current.close()} aria-label="Fermer">
              ×
            </button>
          </div>
          <p className="panneau-demo__aide">Les changements s’appliquent tout de suite au site derrière.</p>

          {/* --- Nom --- */}
          <div className="panneau-demo__champ">
            <label htmlFor="demo-nom">Nom du restaurant</label>
            <input
              id="demo-nom"
              type="text"
              value={nomTape}
              placeholder={restaurant.nom}
              maxLength={NOM_MAX * 2}
              onChange={(e) => changerNom(e.target.value)}
              autoComplete="off"
            />
            <p className="panneau-demo__compteur">
              {Array.from(nettoyerNom(nomTape)).length} / {NOM_MAX} caractères
              {Array.from(nomTape.trim()).length > NOM_MAX && ' · le nom est coupé à 30'}
            </p>
          </div>

          {/* --- Couleur --- */}
          <fieldset className="panneau-demo__champ">
            <legend>Couleur principale</legend>
            <div className="panneau-demo__pastilles">
              {SUGGESTIONS.map((c) => (
                <button
                  key={c}
                  type="button"
                  className="panneau-demo__pastille"
                  style={{ background: c }}
                  aria-label={`Couleur ${c}`}
                  aria-pressed={couleur === c}
                  onClick={() => changerCouleur(c)}
                />
              ))}
            </div>
            <div className="panneau-demo__hex">
              <input
                type="color"
                value={couleur.toLowerCase()}
                onChange={(e) => changerCouleur(e.target.value)}
                aria-label="Choisir une couleur précise"
              />
              <span aria-hidden="true">#</span>
              <input
                type="text"
                value={hexTape}
                maxLength={6}
                spellCheck={false}
                autoCapitalize="characters"
                onChange={(e) => changerCouleur(e.target.value)}
                aria-label="Code de la couleur, 6 caractères"
                aria-invalid={!hexValide}
              />
            </div>
            {!hexValide && <p className="panneau-demo__erreur">6 caractères de 0 à 9 et de A à F. En attendant, on garde la couleur précédente.</p>}
            {hexValide && contraste(couleur, '#F5EFE3') < 1.6 && (
              <p className="panneau-demo__aide">Couleur très claire : les textes passent automatiquement en foncé.</p>
            )}
          </fieldset>

          {/* --- Photo --- */}
          <div className="panneau-demo__champ">
            <span className="panneau-demo__label">Photo d’accueil</span>
            <label className="bouton bouton--contour bouton--petit panneau-demo__fichier">
              Choisir une photo
              <input type="file" accept="image/*" onChange={changerPhoto} />
            </label>
            {photoPerso && (
              <button type="button" className="bouton bouton--lien" onClick={() => setPhotoPerso(null)}>
                Remettre la photo d’origine
              </button>
            )}
            {erreurPhoto && <p className="panneau-demo__erreur">{erreurPhoto}</p>}
            <p className="panneau-demo__aide">La photo reste dans ce navigateur : rien n’est envoyé.</p>
          </div>

          <div className="panneau-demo__actions">
            <button type="button" className="bouton bouton--plein bouton--large" onClick={() => jeVeuxCeSite(nom, couleur)}>
              Je veux ce site
            </button>
            <button type="button" className="bouton bouton--contour bouton--large" onClick={copierLien}>
              {copie ? 'Lien copié' : 'Copier le lien de cette démo'}
            </button>
            <button type="button" className="bouton bouton--lien" onClick={toutRemettre}>
              Tout remettre à zéro
            </button>
          </div>
        </div>
      </dialog>
    </>
  )
}
