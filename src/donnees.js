// =====================================================================
//  donnees.js — LE SEUL FICHIER À CHANGER POUR UN NOUVEAU CLIENT
// ---------------------------------------------------------------------
//  Nom, couleur, téléphone, adresse, horaires, textes, plats, prix et
//  photos : tout est ici. Les composants React lisent ce fichier et
//  n'écrivent jamais ces informations eux-mêmes.
// =====================================================================

// ---------------------------------------------------------------------
// 1. L'identité du restaurant
// ---------------------------------------------------------------------
export const restaurant = {
  nom: 'Braise & Lagune',
  // Nom sous l'icône quand le site est installé sur un téléphone
  // (12 caractères environ, sinon il est coupé).
  nomCourt: 'Braise',
  // Couleur principale (devient la variable CSS --couleur).
  // Format : # suivi de 6 caractères de 0 à 9 et de A à F.
  couleur: '#2F5D3A',
  slogan: 'Cuisine ivoirienne, au feu de bois',
  quartier: 'Cocody',
  ville: 'Abidjan',
  // Adresse affichée telle quelle, et utilisée pour le plan.
  adresse: 'Riviera 2, Cocody, Abidjan',
  // Numéro de test, à remplacer : le préfixe 00 n'est attribué à personne.
  telephone: '+225 00 00 00 00 00',
  // Numéro WhatsApp en chiffres seulement, avec l'indicatif (225…).
  whatsapp: '2250000000000',
  email: '',
}

// ---------------------------------------------------------------------
// 2. Horaires — un jour fermé s'écrit null
//    jour : 0 = dimanche, 1 = lundi … 6 = samedi (comme en JavaScript)
// ---------------------------------------------------------------------
export const horaires = [
  { jour: 1, nom: 'Lundi', ouverture: null, fermeture: null },
  { jour: 2, nom: 'Mardi', ouverture: '11:30', fermeture: '23:00' },
  { jour: 3, nom: 'Mercredi', ouverture: '11:30', fermeture: '23:00' },
  { jour: 4, nom: 'Jeudi', ouverture: '11:30', fermeture: '23:00' },
  { jour: 5, nom: 'Vendredi', ouverture: '11:30', fermeture: '00:00' },
  { jour: 6, nom: 'Samedi', ouverture: '11:30', fermeture: '00:00' },
  { jour: 0, nom: 'Dimanche', ouverture: '12:00', fermeture: '22:00' },
]

// ---------------------------------------------------------------------
// 3. Les services proposés (affichés sur l'accueil et à la commande)
// ---------------------------------------------------------------------
export const services = {
  surPlace: true,
  aEmporter: true,
  livraison: true,
  fraisLivraison: 1000, // en FCFA, 0 si la livraison est offerte
  zoneLivraison: 'Cocody, Riviera, Angré et Deux-Plateaux',
}

// ---------------------------------------------------------------------
// 4. Les textes du site
// ---------------------------------------------------------------------
export const textes = {
  accueil: {
    surtitre: 'Midi et soir · Cocody',
    titre: 'Poisson braisé, kédjénou, foutou sauce graine.',
    intro:
      'La cuisine du pays, cuite sur la braise et servie sans chichis, sous les manguiers.',
    boutonCommander: 'Commander',
    boutonMenu: 'Voir le menu',
    legendePhoto: 'Poisson et poulet sur la braise',
  },
  ambiance: {
    titre: 'Une grande table, du feu, et le temps de manger.',
    texte:
      'Ici, on vient entre collègues à midi et en famille le soir. Les grillades cuisent devant vous, les sauces mijotent depuis le matin et l’attiéké arrive chaud.',
  },
  platsDuMoment: {
    titre: 'Les plats du moment',
    texte: 'Ce que la cuisine prépare en ce moment.',
  },
  histoire: {
    titre: 'Notre histoire',
    court:
      'Tout a commencé avec un four à braise dans une cour de Cocody. Les recettes sont celles de la famille, les produits viennent du marché le matin même.',
    // Texte complet, page Galerie et histoire (un paragraphe par ligne).
    long: [
      'Tout a commencé avec un four à braise dans une cour de Cocody. Le soir, les voisins venaient pour le poisson ; ils sont restés pour la sauce graine.',
      'Les recettes sont celles de la famille. Les poissons, les légumes et les épices arrivent du marché le matin même. Ce qui n’est pas vendu le soir n’est pas servi le lendemain.',
      'Aujourd’hui, la cour est devenue un restaurant, mais la braise est toujours la même.',
    ],
  },
  menu: {
    titre: 'Le menu',
    intro: 'Les prix sont en francs CFA. Les plats marqués « épuisé » reviennent dès le prochain service.',
  },
  commande: {
    titre: 'Votre commande',
    intro: 'Choisissez vos plats, puis envoyez la commande sur WhatsApp. Nous confirmons par message.',
    panierVide: 'Votre panier est vide pour l’instant.',
  },
  reserver: {
    titre: 'Réserver une table',
    intro: 'Indiquez le jour, l’heure et le nombre de personnes. La demande part sur WhatsApp et nous confirmons rapidement.',
  },
  galerie: {
    titre: 'Galerie et histoire',
  },
  contact: {
    titre: 'Nous trouver',
    intro: 'Le plus simple pour nous joindre : un message WhatsApp.',
  },
}

// ---------------------------------------------------------------------
// 4 bis. Réservations
// ---------------------------------------------------------------------
export const reservations = {
  maxPersonnes: 20, // au-delà, on invite à appeler
  intervalleMinutes: 30, // un créneau toutes les 30 minutes
  derniereAvantFermeture: 60, // dernier créneau 1 h avant la fermeture
  joursAvance: 60, // on peut réserver jusqu'à 60 jours à l'avance
}

// ---------------------------------------------------------------------
// 5. Les photos
//    src : le fichier dans public/photos   alt : sa description pour l'accessibilité
//    Les photos sont en WebP, réduites à 800-1440 px de large (voir le README).
//    auteur, licence, source : obligatoires pour les crédits
// ---------------------------------------------------------------------
export const photos = {
  accueil: {
    src: 'photos/accueil.webp',
    // Version plus légère, chargée sur les petits écrans
    srcPetit: 'photos/accueil-800.webp',
    alt: 'Poissons et morceaux de poulet en train de griller sur la braise',
    auteur: 'Blessingedi76',
    licence: 'CC BY-SA 4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Poissons_et_poulet_brais%C3%A9.jpg',
  },
  attiekePoisson: {
    src: 'photos/attieke-poisson.webp',
    alt: 'Assiette d’attiéké avec un poisson fumé et des tomates',
    auteur: 'Papischou',
    licence: 'CC BY-SA 4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Atti%C3%A9k%C3%A9_Poisson_Fum%C3%A9.jpg',
  },
  kedjenou: {
    src: 'photos/kedjenou.webp',
    alt: 'Kédjénou de poisson dans sa sauce rouge',
    auteur: 'Liliane.logbo',
    licence: 'CC BY-SA 4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Kedjenou_de_Poisson.JPG',
  },
  foutou: {
    src: 'photos/foutou.webp',
    alt: 'Boule de foutou dans une assiette de sauce graine',
    auteur: 'Kanjulien',
    licence: 'CC BY-SA 4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Foutou-sauce_graine.jpg',
  },
  alloco: {
    src: 'photos/alloco.webp',
    alt: 'Assiette d’alloco, bananes plantain frites',
    auteur: 'Krista',
    licence: 'CC BY 2.0',
    source: 'https://commons.wikimedia.org/wiki/File:Aloko.jpg',
  },
  grillades: {
    src: 'photos/grillades.webp',
    alt: 'Poisson et poulet braisés servis sur une plaque',
    auteur: 'Mviena',
    licence: 'CC BY-SA 4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Poisson_et_poulet_brais%C3%A9s.jpg',
  },
  maquis: {
    src: 'photos/maquis.webp',
    alt: 'Clients attablés dans un maquis d’Abidjan',
    auteur: 'Amani konan romaric',
    licence: 'CC BY-SA 4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Dans_un_maquis_a_Abidjan.jpg',
  },
  attiekeMaquis: {
    src: 'photos/attieke-maquis.webp',
    alt: 'Plat d’attiéké poisson servi dans un maquis',
    auteur: 'Jessica Sagou',
    licence: 'CC BY-SA 4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Atti%C3%A9k%C3%A9_poisson_au_maquis.JPG',
  },
}

// ---------------------------------------------------------------------
// 6. Le menu
//    prix : en FCFA, nombre entier sans espace
//    photo : une clé de l'objet photos ci-dessus, ou null
//    disponible : false pour un plat épuisé
//    duMoment : true pour l'afficher sur l'accueil
// ---------------------------------------------------------------------
export const categories = [
  { id: 'grillades', nom: 'À la braise' },
  { id: 'sauces', nom: 'Sauces et mijotés' },
  { id: 'accompagnements', nom: 'Accompagnements' },
  { id: 'boissons', nom: 'Boissons' },
  { id: 'desserts', nom: 'Douceurs' },
]

export const plats = [
  {
    id: 'attieke-poisson',
    nom: 'Attiéké poisson braisé',
    categorie: 'grillades',
    description: 'Carpe entière braisée, attiéké frais, tomates, oignons et piment à part.',
    prix: 4500,
    photo: 'attiekePoisson',
    disponible: true,
    duMoment: true,
  },
  {
    id: 'poulet-braise',
    nom: 'Poulet braisé',
    categorie: 'grillades',
    description: 'Demi-poulet mariné la veille, cuit lentement sur la braise.',
    prix: 5000,
    photo: 'grillades',
    disponible: true,
    duMoment: false,
  },
  {
    id: 'kedjenou-poisson',
    nom: 'Kédjénou de poisson',
    categorie: 'sauces',
    description: 'Mijoté à l’étouffée dans le canari, avec tomates, aubergines et gingembre.',
    prix: 6000,
    photo: 'kedjenou',
    disponible: true,
    duMoment: true,
  },
  {
    id: 'foutou-graine',
    nom: 'Foutou sauce graine',
    categorie: 'sauces',
    description: 'Foutou banane pilé minute et sauce graine au poisson fumé.',
    prix: 5000,
    photo: 'foutou',
    disponible: false,
    duMoment: true,
  },
  {
    id: 'alloco',
    nom: 'Alloco',
    categorie: 'accompagnements',
    description: 'Banane plantain bien mûre, frite à l’huile rouge.',
    prix: 1000,
    photo: 'alloco',
    disponible: true,
    duMoment: true,
  },
  {
    id: 'attieke-nature',
    nom: 'Attiéké nature',
    categorie: 'accompagnements',
    description: 'La portion d’attiéké frais, servie chaude.',
    prix: 500,
    photo: null,
    disponible: true,
    duMoment: false,
  },
  {
    id: 'bissap',
    nom: 'Bissap maison',
    categorie: 'boissons',
    description: 'Fleurs d’hibiscus, menthe et gingembre. Bouteille de 50 cl.',
    prix: 1000,
    photo: null,
    disponible: true,
    duMoment: false,
  },
  {
    id: 'gnamakoudji',
    nom: 'Gnamakoudji',
    categorie: 'boissons',
    description: 'Jus de gingembre frais, citron et ananas. Bouteille de 50 cl.',
    prix: 1000,
    photo: null,
    disponible: true,
    duMoment: false,
  },
  {
    id: 'degue',
    nom: 'Dêguê',
    categorie: 'desserts',
    description: 'Mil et yaourt, servi bien frais.',
    prix: 1500,
    photo: null,
    disponible: true,
    duMoment: false,
  },
]

// ---------------------------------------------------------------------
// 7. Galerie (clés de l'objet photos)
// ---------------------------------------------------------------------
export const galerie = ['maquis', 'accueil', 'attiekeMaquis', 'kedjenou', 'grillades', 'foutou']

// ---------------------------------------------------------------------
// 8. Ooda Digital (utilisé seulement par la version démo)
// ---------------------------------------------------------------------
export const ooda = {
  whatsapp: '', // à remplir : numéro WhatsApp d'Ooda, chiffres seulement
  modele: 'Restaurant',
}
