// Outils pour la couleur principale.
// But : quelle que soit la couleur choisie (même en démo), les textes
// doivent rester lisibles. On calcule donc des variantes à partir d'elle.

// Vérifie qu'une couleur a exactement la forme "#RRGGBB".
export function estCouleurValide(texte) {
  return typeof texte === 'string' && /^#[0-9A-Fa-f]{6}$/.test(texte)
}

// "#2F5D3A" -> [47, 93, 58]
function versRVB(hex) {
  const n = parseInt(hex.slice(1), 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}

// [47, 93, 58] -> "#2f5d3a"
function versHex([r, v, b]) {
  return '#' + [r, v, b].map((c) => Math.round(c).toString(16).padStart(2, '0')).join('')
}

// Luminance relative (formule officielle du W3C, de 0 = noir à 1 = blanc).
function luminance(hex) {
  const [r, v, b] = versRVB(hex).map((c) => {
    const s = c / 255
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * v + 0.0722 * b
}

// Contraste entre deux couleurs : 1 (aucun) à 21 (noir sur blanc).
// Un texte normal doit atteindre au moins 4,5.
export function contraste(a, b) {
  const [l1, l2] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (l1 + 0.05) / (l2 + 0.05)
}

// Mélange une couleur avec une autre (part de 0 à 1).
function melanger(hex, autre, part) {
  const a = versRVB(hex)
  const b = versRVB(autre)
  return versHex(a.map((c, i) => c + (b[i] - c) * part))
}

// Assombrit la couleur pas à pas jusqu'à ce qu'elle soit lisible
// comme texte sur le fond donné.
function assombrirJusquaLisible(hex, fond, encre) {
  let resultat = hex
  for (let part = 0; part <= 1 && contraste(resultat, fond) < 4.5; part += 0.05) {
    resultat = melanger(hex, encre, part)
  }
  return resultat
}

// Calcule toutes les variables CSS liées à la couleur principale.
//   --couleur        la couleur choisie (fonds de boutons, bandeaux)
//   --sur-couleur    le texte posé sur la couleur (clair ou foncé)
//   --couleur-texte  la couleur utilisable pour du texte sur le fond papier
//   --couleur-pale   une version très claire pour les fonds doux
export function variablesCouleur(hex, { papier, encre }) {
  // Couleur invalide (faute de frappe dans donnees.js) : on prend l'encre.
  const couleur = estCouleurValide(hex) ? hex : encre
  const surCouleur = contraste(couleur, papier) >= contraste(couleur, encre) ? papier : encre
  return {
    '--couleur': couleur,
    '--sur-couleur': surCouleur,
    '--couleur-texte': assombrirJusquaLisible(couleur, papier, encre),
    '--couleur-pale': melanger(couleur, papier, 0.86),
  }
}
