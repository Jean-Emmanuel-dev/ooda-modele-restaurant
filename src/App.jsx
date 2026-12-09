import { Suspense, useEffect } from 'react'
import { chargerPage } from './outils/chargerPage.js'
import { Route, Routes, useLocation } from 'react-router-dom'
import { restaurant } from './donnees.js'
import { variablesCouleur } from './outils/couleur.js'
import { IdentiteFournisseur } from './demo/Identite.jsx'
import { useIdentite } from './demo/useIdentite.js'
import Entete from './composants/Entete.jsx'
import PiedDePage from './composants/PiedDePage.jsx'
import Accueil from './pages/Accueil.jsx'
import { PanierFournisseur } from './panier/Panier.jsx'
import BarrePanier from './panier/BarrePanier.jsx'

// Chargement « à la demande » : le code d'une page n'est téléchargé que
// lorsqu'on y va. L'accueil, lui, est chargé tout de suite (première page vue).
const Menu = chargerPage(() => import('./pages/Menu.jsx'))
const Commande = chargerPage(() => import('./pages/Commande.jsx'))
const Reserver = chargerPage(() => import('./pages/Reserver.jsx'))
const Galerie = chargerPage(() => import('./pages/Galerie.jsx'))
const Contact = chargerPage(() => import('./pages/Contact.jsx'))
const Introuvable = chargerPage(() => import('./pages/Introuvable.jsx'))
// Le code de la démo n'est téléchargé qu'avec ?demo=1
const DialogueDemo = chargerPage(() => import('./demo/DialogueDemo.jsx'))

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
        {/* Suspense : ce qu'on affiche pendant le court téléchargement d'une page.
            key={pathname} rejoue l'animation d'entrée à chaque changement de page. */}
        <Suspense fallback={<div className="page-chargement" aria-hidden="true" />}>
          <div key={pathname} className="page-entree">
            <Routes>
              <Route path="/" element={<Accueil />} />
              <Route path="/menu" element={<Menu />} />
              <Route path="/commande" element={<Commande />} />
              <Route path="/reserver" element={<Reserver />} />
              <Route path="/galerie" element={<Galerie />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<Introuvable />} />
            </Routes>
          </div>
        </Suspense>
      </main>
      <PiedDePage />
      <BarrePanier />
      {/* La fenêtre « Ceci est une démo » n'existe qu'en démo */}
      {estDemo && (
        <Suspense fallback={null}>
          <DialogueDemo />
        </Suspense>
      )}
    </>
  )
}
