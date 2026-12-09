// Tests automatiques des règles importantes. Lancer avec :  npm test
// node:test est inclus dans Node.js : aucune bibliothèque à installer.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { lireCouleur, lireParametres, nettoyerNom } from '../src/demo/parametres.js'
import { contraste, variablesCouleur } from '../src/outils/couleur.js'
import { messageOoda } from '../src/demo/jeVeuxCeSite.js'
import { messageCommande } from '../src/outils/messages.js'
import { prix } from '../src/outils/format.js'
import { creneauxDuJour } from '../src/outils/creneaux.js'
import { categories, horaires, photos, plats, restaurant } from '../src/donnees.js'

const THEME = { papier: '#F5EFE3', encre: '#1F1B16' }

test('sans ?demo=1, nom et couleur sont ignorés', () => {
  assert.deepEqual(lireParametres('?nom=Pirate&couleur=FF0000'), { actif: false, nom: null, couleur: null })
  assert.equal(lireParametres('?demo=0&nom=Pirate').actif, false)
})

test('?demo=1 avec nom et couleur', () => {
  assert.deepEqual(lireParametres('?demo=1&nom=Chez%20Awa&couleur=C2410C'), {
    actif: true,
    nom: 'Chez Awa',
    couleur: '#C2410C',
  })
})

test('le nom est coupé à 30 caractères, les emojis comptent pour 1', () => {
  assert.equal(nettoyerNom('A'.repeat(50)).length, 30)
  assert.equal(Array.from(nettoyerNom('🍗'.repeat(40))).length, 30)
})

test('un nom vide ou fait d’espaces garde le nom d’origine', () => {
  assert.equal(lireParametres('?demo=1&nom=').nom, null)
  assert.equal(lireParametres('?demo=1&nom=%20%20').nom, null)
})

test('un nom avec <script> reste du texte (React l’affichera tel quel)', () => {
  assert.equal(nettoyerNom('<script>alert(1)</script>'), '<script>alert(1)</script>')
})

test('les caractères invisibles et retours à la ligne sont retirés', () => {
  assert.equal(nettoyerNom('Chez\nAwa\u0000'), 'Chez Awa')
})

test('couleur : exactement 6 caractères de 0 à 9 et de A à F', () => {
  assert.equal(lireCouleur('c2410c'), '#C2410C')
  for (const faux of ['ZZZ123', '12345', '1234567', '#C2410C', '', null, 'red']) {
    assert.equal(lireCouleur(faux), null, faux)
  }
})

test('quelle que soit la couleur, les textes restent lisibles (contraste ≥ 4,5)', () => {
  for (const c of ['#FFFFFF', '#FFFF00', '#000000', '#C2410C', '#00FF00', '#F5EFE3', '#808080', restaurant.couleur]) {
    const v = variablesCouleur(c, THEME)
    assert.ok(contraste(v['--couleur'], v['--sur-couleur']) >= 3, `bouton ${c}`) // gros texte de bouton
    assert.ok(contraste(v['--couleur-texte'], THEME.papier) >= 4.5, `texte ${c}`)
  }
})

test('message « Je veux ce site »', () => {
  assert.equal(
    messageOoda('Chez Awa', '#C2410C'),
    'Bonjour Ooda, je veux le modèle Restaurant pour Chez Awa, couleur #C2410C.',
  )
})

test('message de commande : plats, livraison et total', () => {
  const plat = plats.find((p) => p.disponible)
  const msg = messageCommande({
    nomRestaurant: 'Chez Awa',
    lignes: [{ plat, quantite: 2, sousTotal: plat.prix * 2 }],
    mode: 'livraison',
    fraisLivraison: 1000,
    total: plat.prix * 2 + 1000,
    nom: 'Kouassi',
    adresse: 'Riviera 3',
  })
  assert.match(msg, /^Bonjour Chez Awa/)
  assert.ok(msg.includes(`Total : ${prix(plat.prix * 2 + 1000)}`))
  assert.ok(msg.includes('Adresse : Riviera 3'))
})

test('réservation : aucun créneau un jour de fermeture', () => {
  const ferme = horaires.find((h) => !h.ouverture)
  if (!ferme) return
  const d = new Date(2030, 0, 1)
  while (d.getDay() !== ferme.jour) d.setDate(d.getDate() + 1)
  assert.deepEqual(creneauxDuJour(d, new Date(2029, 0, 1)), [])
})

// Vérifie que donnees.js est bien rempli : utile après l'avoir modifié pour un client.
test('donnees.js est cohérent', () => {
  assert.ok(restaurant.nom.trim(), 'nom vide')
  assert.match(restaurant.couleur, /^#[0-9A-Fa-f]{6}$/, 'couleur au mauvais format')
  const idsCategories = categories.map((c) => c.id)
  const ids = new Set()
  for (const p of plats) {
    assert.ok(!ids.has(p.id), `id en double : ${p.id}`)
    ids.add(p.id)
    assert.ok(idsCategories.includes(p.categorie), `${p.id} : catégorie inconnue`)
    assert.ok(Number.isInteger(p.prix) && p.prix >= 0, `${p.id} : prix invalide`)
    assert.ok(p.photo === null || photos[p.photo], `${p.id} : photo inconnue`)
  }
  for (const [cle, ph] of Object.entries(photos)) {
    assert.ok(ph.alt && ph.auteur && ph.licence && ph.source, `photo ${cle} : crédit incomplet`)
  }
})
