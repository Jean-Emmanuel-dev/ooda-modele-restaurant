import { Link } from 'react-router-dom'

// Affichée quand l'adresse ne correspond à aucune page.
export default function Introuvable() {
  return (
    <section className="conteneur page page--etroite">
      <h1>Cette page n’existe pas</h1>
      <p>Le lien est peut-être incomplet.</p>
      <Link to="/" className="bouton bouton--contour">Retour à l’accueil</Link>
    </section>
  )
}
