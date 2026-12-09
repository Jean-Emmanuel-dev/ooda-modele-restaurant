// Généré au build par vite.config.js — ne pas modifier à la main.
const CACHE = 'restaurant-127a5706aa'
const ESSENTIELS = ["./","./assets/index-B-qa0TUo.js","./assets/BandeauDemo-D7gQ1U2r.js","./assets/Champ-D-ypVrIp.js","./assets/Commande-C7l1FcXj.js","./assets/Contact-uYRjCbFc.js","./assets/DialogueDemo-J14ZhKDa.js","./assets/Galerie-CUPnZkxQ.js","./assets/Introuvable-DJezyj0u.js","./assets/Menu-Drzfmgy5.js","./assets/Reserver-CSF0wYaJ.js","./assets/demo-BUbdz5YJ.js","./assets/demo-FDWTbWAe.css","./assets/figtree-latin-wght-normal-D_ZTVpCC.woff2","./assets/index-BAn9d6ku.css","./assets/young-serif-latin-400-normal-DIMmNPI9.woff2"]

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
