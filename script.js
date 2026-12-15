/**
 * Script de la landing page.
 * 1. Carrousel de la zone d'accueil
 * 2. Changement de thème de couleur
 * 3. Formulaire de démonstration
 */

/* ---------- 1. Carrousel (zone d'accueil) ---------- */

const slides = document.querySelectorAll("#hero .slide");
let current = 0;

// Afficher la slide suivante toutes les 4 secondes
setInterval(() => {
  slides[current].classList.remove("active");
  current = (current + 1) % slides.length;
  slides[current].classList.add("active");
}, 4000);

/* ---------- 2. Thème de couleur ---------- */

// Chaque thème correspond à une classe CSS définie dans style.css
const themes = [
  { classe: "theme-bleu",   nom: "Bleu" },
  { classe: "theme-violet", nom: "Violet" },
  { classe: "theme-rouge",  nom: "Rouge" },
  { classe: "theme-jaune",  nom: "Jaune" },
  { classe: "theme-vert",   nom: "Vert" },
];

const racine = document.documentElement;
const bouton = document.getElementById("theme-btn");
const libelle = document.getElementById("theme-nom");

let indexTheme = 0;

// Restaurer le dernier thème choisi, si le stockage est disponible
try {
  const sauvegarde = parseInt(localStorage.getItem("themeIndex"), 10);
  if (sauvegarde >= 0 && sauvegarde < themes.length) indexTheme = sauvegarde;
} catch (e) {
  // Stockage indisponible : conserver le thème par défaut
}

/**
 * Applique un thème à la page et le mémorise.
 * @param {number} i - Index du thème dans le tableau `themes`.
 */
function appliquerTheme(i) {
  themes.forEach(t => racine.classList.remove(t.classe));
  racine.classList.add(themes[i].classe);
  libelle.textContent = themes[i].nom;
  try { localStorage.setItem("themeIndex", i); } catch (e) {}
}

// Passer au thème suivant à chaque clic, en boucle
bouton.addEventListener("click", () => {
  indexTheme = (indexTheme + 1) % themes.length;
  appliquerTheme(indexTheme);
});

appliquerTheme(indexTheme);

/* ---------- 3. Formulaire de démonstration ---------- */

const formulaire = document.getElementById("form-chaussette");
const merci = document.getElementById("form-merci");

// Aucun envoi réel : afficher le message de remerciement et vider les champs
formulaire.addEventListener("submit", (e) => {
  e.preventDefault();
  merci.hidden = false;
  formulaire.reset();
});
