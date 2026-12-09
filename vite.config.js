import { createHash } from 'node:crypto'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { restaurant } from './src/donnees.js'

// ---------------------------------------------------------------------
// Petit plugin maison : rend le site « installable » (PWA).
// Au moment du build, il fabrique :
//   - manifest.webmanifest : nom, couleur et icônes de l'application,
//     lus dans src/donnees.js (rien n'est écrit en dur ici) ;
//   - sw.js : le « service worker », qui garde le site en mémoire sur le
//     téléphone. Les visites suivantes sont presque instantanées et le
//     menu reste consultable sans réseau.
// Il ajoute aussi dans index.html le lien vers le manifeste et le
// préchargement des polices.
// ---------------------------------------------------------------------
function pwa() {
  return {
    name: 'ooda-pwa',
    apply: 'build',

    transformIndexHtml(html, { bundle }) {
      const polices = Object.keys(bundle || {}).filter((f) => /latin-(400|wght)-normal.*\.woff2$/.test(f) && !f.includes('ext'))
      const balises = [
        '<link rel="manifest" href="./manifest.webmanifest" />',
        '<link rel="apple-touch-icon" href="./icones/apple-touch-icon.png" />',
        ...polices.map((f) => `<link rel="preload" href="./${f}" as="font" type="font/woff2" crossorigin />`),
      ]
      return html.replace('</head>', `    ${balises.join('\n    ')}\n  </head>`)
    },

    generateBundle(_options, bundle) {
      const manifeste = {
        name: restaurant.nom,
        short_name: restaurant.nomCourt || restaurant.nom,
        description: restaurant.slogan,
        start_url: './',
        scope: './',
        display: 'standalone',
        background_color: '#F5EFE3',
        theme_color: restaurant.couleur,
        lang: 'fr',
        icons: [
          { src: 'icones/icone-192.png', sizes: '192x192', type: 'image/png', purpose: 'any maskable' },
          { src: 'icones/icone-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' },
        ],
      }
      this.emitFile({ type: 'asset', fileName: 'manifest.webmanifest', source: JSON.stringify(manifeste, null, 2) })

      // Fichiers à garder en mémoire dès l'installation : la page et le code principal.
      const essentiels = ['./', ...Object.keys(bundle).filter((f) => /\.(js|css|woff2)$/.test(f) && !f.includes('ext')).map((f) => `./${f}`)]
      // La version change dès qu'un fichier change : l'ancien cache est alors supprimé.
      const version = createHash('sha1').update(essentiels.join()).digest('hex').slice(0, 10)
      this.emitFile({ type: 'asset', fileName: 'sw.js', source: serviceWorker(version, essentiels) })
    },
  }
}

function serviceWorker(version, essentiels) {
  return `// Généré au build par vite.config.js — ne pas modifier à la main.
const CACHE = 'restaurant-${version}'
const ESSENTIELS = ${JSON.stringify(essentiels)}

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ESSENTIELS)).then(() => self.skipWaiting()))
})

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((cles) => Promise.all(cles.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('fetch', (e) => {
  const req = e.request
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return

  // La page elle-même : d'abord le réseau (pour avoir la dernière version),
  // sinon la copie gardée (sans réseau).
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).catch(() => caches.match('./')))
    return
  }

  // Code, styles, polices, photos : d'abord la copie gardée (instantané),
  // sinon le réseau, et on garde une copie pour la prochaine fois.
  e.respondWith(
    caches.match(req).then(
      (garde) =>
        garde ||
        fetch(req).then((rep) => {
          if (rep.ok) {
            const copie = rep.clone()
            caches.open(CACHE).then((c) => c.put(req, copie))
          }
          return rep
        }),
    ),
  )
})
`
}

// base: './' rend les chemins relatifs : le site marche aussi bien
// à la racine d'un domaine que dans un sous-dossier (GitHub Pages).
export default defineConfig({
  base: './',
  plugins: [react(), pwa()],
})
