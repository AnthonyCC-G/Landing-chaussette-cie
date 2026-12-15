# Chaussette & Cie - Landing page

Landing page de démonstration pour une entreprise fictive : une agence de retrouvailles pour chaussettes orphelines. Projet réalisé en HTML, CSS et JavaScript, sans framework.

**Démo** : https://anthonycc-g.github.io/Landing-chaussette-cie/

## Fonctionnalités

- Barre de navigation fixe en glassmorphism, avec 5 liens vers les zones de la page
- Bouton de changement de couleur : 5 thèmes (bleu, violet, rouge, jaune, vert), mémorisé dans le navigateur
- Cards et boutons en neumorphism, adaptés à chaque thème
- Carrousel automatique dans la zone d'accueil
- Cards disposées en diagonale (CSS Grid)
- Formulaire de démonstration, sans envoi réel
- Affichage adapté aux tablettes et aux mobiles
- Animation désactivée si le système demande moins de mouvement

## Structure de la page

| Zone | Identifiant | Contenu |
|------|-------------|---------|
| 1 | `#hero` | Accueil : carrousel et bouton d'action |
| 2 | `#cards` | Avantages : 2 cards |
| 3 | `#temoignage` | Témoignage client |
| 4 | `#etapes` | Étapes : 3 cards en diagonale |
| 5 | `#footer` | Formulaire et informations de contact |

## Fichiers

- `index.html` : structure et contenu des zones
- `style.css` : mise en forme, thèmes et effets
- `script.js` : carrousel, changement de thème, formulaire

## Lancer le projet

Ouvrir `index.html` dans un navigateur. Aucune installation n'est nécessaire.

## Ajouter un thème de couleur

1. Définir une classe dans `style.css`, avec la teinte (`--h`) et la luminosité de la card foncée (`--l-card`) :
   ```css
   .theme-orange { --h: 25; --l-card: 35%; }
   ```
2. Ajouter le thème au tableau `themes` dans `script.js` :
   ```js
   { classe: "theme-orange", nom: "Orange" },
   ```

Les autres couleurs, les ombres et le verre se déduisent automatiquement de la teinte.

## Remarques

- L'entreprise, les témoignages et les coordonnées sont fictifs.
- Le formulaire n'envoie aucune donnée : il affiche seulement un message de remerciement.
- Les slides de la zone d'accueil contiennent du texte. Une image de fond peut être ajoutée dans `style.css` (voir le commentaire de la classe `.slide`).

## Technologies

HTML5, CSS3 (variables, Grid, Flexbox, `backdrop-filter`), JavaScript (ES6).
