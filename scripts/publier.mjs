// =====================================================================
//  npm run publier — met le site en ligne sur GitHub Pages
// ---------------------------------------------------------------------
//  1. lance les tests et fabrique le site (dist/)
//  2. envoie le contenu de dist/ sur la branche gh-pages du dépôt
//  GitHub Pages publie ensuite cette branche (réglage : Settings > Pages >
//  « Deploy from a branch », branche gh-pages, dossier / (root)).
//
//  Marche sous Windows, macOS et Linux (Node.js uniquement, pas de bash).
// =====================================================================
import { execSync } from 'node:child_process'
import { mkdtempSync, rmSync, writeFileSync, cpSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const lancer = (commande, options = {}) => execSync(commande, { stdio: 'inherit', ...options })
const lire = (commande) => execSync(commande, { encoding: 'utf8' }).trim()

// L'adresse du dépôt GitHub (celle de « origin »)
const depot = lire('git remote get-url origin')

console.log('\n1/3 Tests…')
lancer('npm test')

console.log('\n2/3 Fabrication du site…')
lancer('npm run build')

console.log(`\n3/3 Envoi sur la branche gh-pages de ${depot}…`)
// On copie dist/ dans un dossier temporaire et on en fait un petit dépôt git
// qui ne contient que le site final : il remplace l'ancienne branche gh-pages.
const dossier = mkdtempSync(join(tmpdir(), 'publier-'))
try {
  cpSync('dist', dossier, { recursive: true })
  writeFileSync(join(dossier, '.nojekyll'), '') // dit à GitHub de servir les fichiers tels quels
  const ici = { cwd: dossier }
  lancer('git init -q -b gh-pages', ici)
  lancer('git add -A', ici)
  lancer(`git commit -q -m "Publication du ${new Date().toISOString().slice(0, 16).replace('T', ' ')}"`, ici)
  lancer(`git push -q -f "${depot}" gh-pages`, ici)
} finally {
  rmSync(dossier, { recursive: true, force: true })
}

console.log('\nC’est en ligne. GitHub Pages met en général moins d’une minute à se mettre à jour.')
