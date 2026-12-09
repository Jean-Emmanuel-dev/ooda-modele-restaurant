# Ooda · Modèle Restaurant

Site de restaurant prêt à vendre, par **Ooda Digital** (Abidjan).
Restaurant d'exemple : **Braise & Lagune**, cuisine ivoirienne (nom inventé).

- Pages : Accueil, Menu, Commande (message WhatsApp prêt), Réserver, Galerie et histoire, Contact
- Version démo pour les prospects : `?demo=1` dans l'adresse
- React + Vite, JavaScript, CSS. Aucun serveur, aucune clé secrète.
- Installable sur téléphone (PWA), consultable sans réseau après la première visite

**Démo en ligne :** https://jean-emmanuel-dev.github.io/ooda-modele-restaurant/?demo=1&nom=Chez%20Awa&couleur=C2410C

| Ordinateur | Tablette | Android |
|---|---|---|
| ![Ordinateur](captures/ordinateur-1440.png) | ![Tablette](captures/tablette-820.png) | ![Android](captures/android-360.png) |

---

## 1. Lancer le site

Il faut [Node.js](https://nodejs.org) version 20 ou plus.

```bash
npm install        # une seule fois : installe React, Vite…
npm run dev        # site de travail sur http://localhost:5173
npm test           # vérifie les règles (démo, couleurs, donnees.js)
npm run build      # fabrique le site final dans le dossier dist/
npm run preview    # affiche le site final pour le vérifier
npm run publier    # tests + build + mise en ligne sur GitHub Pages (branche gh-pages)
```

Le dossier `dist/` contient le site complet : il suffit de le copier sur n'importe quel hébergeur
(GitHub Pages, Netlify, Vercel, un hébergement classique). Grâce aux adresses en `#`, aucun réglage de serveur n'est nécessaire.

### Mettre en ligne sur GitHub Pages

`npm run publier` lance les tests, fabrique le site et l'envoie sur la branche `gh-pages` du dépôt.
Réglage à faire une seule fois sur GitHub : **Settings → Pages → Deploy from a branch → `gh-pages` / `(root)`**.
GitHub met ensuite moins d'une minute à mettre le site à jour.

---

## 2. Faire le site d'un nouveau client

**Tout ce qui change d'un client à l'autre est dans un seul fichier : [`src/donnees.js`](src/donnees.js).**
Les autres fichiers ne contiennent ni nom, ni couleur, ni téléphone, ni texte du client.

1. Copier le dépôt (ou créer un nouveau dépôt à partir de celui-ci).
2. Ouvrir `src/donnees.js` et remplir, dans l'ordre :
   - `restaurant` : nom, nom court (sous l'icône du téléphone), couleur (`#` + 6 caractères), slogan, adresse, téléphone, **WhatsApp en chiffres avec 225**
   - `horaires` : un jour fermé s'écrit `ouverture: null`
   - `services` : sur place, à emporter, livraison (frais en FCFA, zone)
   - `textes` : les phrases de chaque page
   - `photos` : voir la partie 3
   - `categories` et `plats` : prix en FCFA **sans espace** (`4500`), `disponible: false` pour un plat épuisé, `duMoment: true` pour l'afficher sur l'accueil
   - `galerie` : les photos de la page Galerie
3. Lancer `npm test` : il signale un plat sans catégorie, un prix mal écrit, une photo sans crédit…
4. Lancer `npm run dev` et regarder chaque page, sur ordinateur et sur téléphone.
5. Lancer `npm run build` et mettre le dossier `dist/` en ligne.

> Le restaurant d'exemple utilise un numéro de test (`+225 00 00 00 00 00`). Ne jamais livrer un site sans avoir mis le vrai numéro.

### La couleur

La couleur principale devient la variable CSS `--couleur`. Le fichier `src/outils/couleur.js` en calcule des variantes
pour que **les textes restent toujours lisibles**, même avec une couleur très claire ou très foncée :

| Variable | Rôle |
|---|---|
| `--couleur` | fond des boutons et des bandeaux |
| `--sur-couleur` | texte posé sur la couleur (clair ou foncé, choisi automatiquement) |
| `--couleur-texte` | la couleur assombrie si besoin pour être lisible sur le fond papier |
| `--couleur-pale` | version très claire pour les fonds doux |

---

## 3. Les photos

Les photos sont dans `public/photos/`, en **WebP** (plus léger que le JPEG).
Pour ajouter la photo d'un client (avec [ffmpeg](https://ffmpeg.org)) :

```bash
# Photo de plat : 800 px de large, environ 50 à 100 Ko
ffmpeg -i plat.jpg -vf "scale=800:-2" -c:v libwebp -quality 74 public/photos/plat.webp

# Photo d'accueil : une grande (1440 px) et une petite pour les téléphones (800 px)
ffmpeg -i accueil.jpg -vf "scale=1440:-2" -c:v libwebp -quality 62 public/photos/accueil.webp
ffmpeg -i accueil.jpg -vf "scale=800:-2"  -c:v libwebp -quality 72 public/photos/accueil-800.webp
```

Puis déclarer la photo dans `photos` de `donnees.js` (`src`, `alt`, `auteur`, `licence`, `source`).
Pour les photos du client lui-même : `auteur: 'Nom du restaurant'`, `licence: 'Tous droits réservés'`.

### Crédits des photos d'exemple

Toutes viennent de **Wikimedia Commons**. Les licences CC BY et CC BY-SA demandent de citer l'auteur :
c'est fait dans `donnees.js` et en bas de chaque page (« Crédits photos »).

| Fichier | Sujet | Auteur | Licence | Source |
|---|---|---|---|---|
| accueil.webp, accueil-800.webp | Poissons et poulet sur la braise | Blessingedi76 | CC BY-SA 4.0 | [Commons](https://commons.wikimedia.org/wiki/File:Poissons_et_poulet_brais%C3%A9.jpg) |
| attieke-poisson.webp | Attiéké poisson fumé | Papischou | CC BY-SA 4.0 | [Commons](https://commons.wikimedia.org/wiki/File:Atti%C3%A9k%C3%A9_Poisson_Fum%C3%A9.jpg) |
| kedjenou.webp | Kédjénou de poisson | Liliane.logbo | CC BY-SA 4.0 | [Commons](https://commons.wikimedia.org/wiki/File:Kedjenou_de_Poisson.JPG) |
| foutou.webp | Foutou sauce graine | Kanjulien | CC BY-SA 4.0 | [Commons](https://commons.wikimedia.org/wiki/File:Foutou-sauce_graine.jpg) |
| alloco.webp | Alloco | Krista | CC BY 2.0 | [Commons](https://commons.wikimedia.org/wiki/File:Aloko.jpg) |
| grillades.webp | Poisson et poulet braisés | Mviena | CC BY-SA 4.0 | [Commons](https://commons.wikimedia.org/wiki/File:Poisson_et_poulet_brais%C3%A9s.jpg) |
| maquis.webp | Dans un maquis à Abidjan | Amani konan romaric | CC BY-SA 4.0 | [Commons](https://commons.wikimedia.org/wiki/File:Dans_un_maquis_a_Abidjan.jpg) |
| attieke-maquis.webp | Attiéké poisson au maquis | Jessica Sagou | CC BY-SA 4.0 | [Commons](https://commons.wikimedia.org/wiki/File:Atti%C3%A9k%C3%A9_poisson_au_maquis.JPG) |

Les photos ont seulement été redimensionnées et converties en WebP.
Pour un vrai client, **ses propres photos** sont toujours préférables.

---

## 4. La version démo

C'est le même site. La démo s'active par l'adresse, avec **les mêmes règles que les autres modèles Ooda** :

| Paramètre | Effet |
|---|---|
| `?demo=1` | active la démo : bandeau « Démo Ooda », panneau de personnalisation |
| `&nom=Chez%20Awa` | remplace le nom partout (30 caractères maximum ; vide = nom d'origine) |
| `&couleur=C2410C` | change la couleur (6 caractères de 0 à 9 et de A à F, sinon couleur d'origine) |

Les paramètres se placent **avant** le `#` :

```
https://…/?demo=1&nom=Chez%20Awa&couleur=C2410C#/menu
```

En démo :

- le panneau **Personnaliser** change le nom, la couleur et la photo d'accueil, et met l'adresse à jour
  (« Copier le lien de cette démo ») ; la photo reste dans le navigateur, rien n'est envoyé ;
- **Je veux ce site** ouvre WhatsApp vers Ooda avec :
  « Bonjour Ooda, je veux le modèle Restaurant pour [nom], couleur [couleur]. »
  Le numéro est `ooda.whatsapp` dans `donnees.js` (**vide pour l'instant** : WhatsApp demande alors de choisir le contact) ;
- commandes, réservations et boutons WhatsApp **n'envoient rien** : une fenêtre affiche « Ceci est une démo » avec le message qui partirait.

Sans `?demo=1`, rien de tout cela n'apparaît : c'est le site du vrai client.

---

## 5. Comment le code est rangé

```
src/
  donnees.js            ← LE fichier du client
  main.jsx              démarre React et le routeur (HashRouter)
  App.jsx               les pages, l'en-tête, le pied de page
  pages/                Accueil, Menu, Commande, Reserver, Galerie, Contact, Introuvable
  composants/           En-tête, pied de page, carte de plat, champ de formulaire, lien WhatsApp
  panier/               le panier partagé (contexte React) et sa barre en bas d'écran
  demo/                 tout le mode démo (règles de l'adresse, bandeau, panneau, fenêtre)
  outils/               prix, horaires, couleurs, messages WhatsApp, envoi, chargement des pages
  styles/               base.css (commun), accueil.css, pages.css
public/photos/          les photos WebP
public/icones/          icônes de l'application installée
scripts/publier.mjs     npm run publier
tests/                  npm test
```

Quelques choix :

- **Un seul point d'envoi** : toutes les commandes, réservations et liens WhatsApp passent par
  `envoyerSurWhatsApp()` (`src/outils/envoi.js`). C'est là que la démo intercepte les envois.
- **Sécurité** : aucun `dangerouslySetInnerHTML`, aucune clé ni mot de passe. Tout ce que tape un visiteur
  est affiché par React comme du texte (un nom `<script>` reste un texte) et encodé avant d'aller dans le lien WhatsApp.
- **Léger sur Android** : environ 220 Ko pour afficher l'accueil sur téléphone, polices comprises.
  Chaque page n'est téléchargée que lorsqu'on y va, et le code de la démo seulement avec `?demo=1`.
  Les photos ne se chargent qu'en arrivant à l'écran, puis apparaissent en fondu.
  Les animations sont en CSS seulement et s'arrêtent si le téléphone demande moins d'animations.
- **Polices dans le projet** (paquets `@fontsource`, licence OFL) : aucun appel à Google Fonts.
- **Installable (PWA)** : `vite.config.js` fabrique au build le manifeste (nom et couleur lus dans `donnees.js`)
  et le service worker `sw.js`, qui garde le site en mémoire. Les visites suivantes sont presque instantanées.
- **Mises à jour sans page blanche** : si quelqu'un a le site ouvert pendant une publication,
  `src/outils/chargerPage.js` recharge la page une fois pour prendre la nouvelle version.
- **Le panier** est gardé dans le navigateur du visiteur (`localStorage`), pour ne pas le perdre en rechargeant la page.

---

## 6. Vérifié avant livraison

- `npm run build` sans erreur, `npm test` : 12 tests réussis, lint sans avertissement
- 7 pages × 360, 820 et 1440 px, en mode normal et en démo : rien ne dépasse
- Nom très long, nom vide, nom avec `<script>` ou `<img onerror>`, couleurs fausses (`ZZZ123`, `12345`, `#C2410C`), très claires (`FFFFFF`, `FFFF00`) ou noire : le site ne casse pas et reste lisible
- Un autre restaurant obtenu en ne changeant que `src/donnees.js`
- **À faire sur un vrai téléphone Android** : ouvrir le lien de démo, faire défiler, ajouter des plats, ouvrir le panneau de démo
