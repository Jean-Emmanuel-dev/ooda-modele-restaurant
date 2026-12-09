import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { restaurant } from './donnees.js'
import { variablesCouleur } from './outils/couleur.js'
import { useApparition } from './outils/useApparition.js'
import { IdentiteFournisseur } from './demo/Identite.jsx'
import { useIdentite } from './demo/useIdentite.js'
import DialogueDemo from './demo/DialogueDemo.jsx'
import Entete from './composants/Entete.jsx'
import PiedDePage from './composants/PiedDePage.jsx'
import Accueil from './pages/Accueil.jsx'
import Menu from './pages/Menu.jsx'
import Commande from './pages/Commande.jsx'
import Reserver from './pages/Reserver.jsx'
import Galerie from './pages/Galerie.jsx'
import Contact from './pages/Contact.jsx'
import Introuvable from './pages/Introuvable.jsx'
import { PanierFournisseur } from './panier/Panier.jsx'
import BarrePanier from './panier/BarrePanier.jsx'

// Les deux couleurs fixes du thème « Lagune » (les mêmes que dans base.css).
const PAPIER = '#F5EFE3'
const ENCRE = '#1F1B16'

// App ne fait qu'une chose : entourer le site de ses deux « fournisseurs »
// (l'identité nom/couleur/photo, et le panier). Chaque page y a accès.
export default function App() {
  return (
    <IdentiteFournisseur>
      <PanierFournisseur>
        <Site />
      </PanierFournisseur>
    </IdentiteFournisseur>
  )
}

function Site() {
  const { pathname } = useLocation()
  const { nom, couleur, estDemo } = useIdentite()

  // Applique la couleur sur <html>, sous forme de variables CSS.
  // Se relance à chaque changement de couleur (panneau de démo).
  useEffect(() => {
    const variables = variablesCouleur(couleur, { papier: PAPIER, encre: ENCRE })
    for (const [cle, valeur] of Object.entries(variables)) {
      document.documentElement.style.setProperty(cle, valeur)
    }
  }, [couleur])

  // Titre de l'onglet du navigateur
  useEffect(() => {
    document.title = `${nom} · ${restaurant.slogan}`
  }, [nom])

  // À chaque changement de page : on remonte en haut.
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  // Fait apparaître doucement les blocs marqués data-apparait.
  useApparition(pathname)

  return (
    <>
      {/* Lien pour clavier et lecteur d'écran. Avec HashRouter, un simple
          href="#contenu" changerait de page : on déplace donc le focus en JS. */}
      <a
        className="lien-evitement"
        href="#contenu"
        onClick={(e) => {
          e.preventDefault()
          document.getElementById('contenu')?.focus()
        }}
      >
        Aller au contenu
      </a>
      <Entete />
      <main id="contenu" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Accueil />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/commande" element={<Commande />} />
          <Route path="/reserver" element={<Reserver />} />
          <Route path="/galerie" element={<Galerie />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Introuvable />} />
        </Routes>
      </main>
      <PiedDePage />
      <BarrePanier />
      {/* La fenêtre « Ceci est une démo » n'existe qu'en démo */}
      {estDemo && <DialogueDemo />}
    </>
  )
}
