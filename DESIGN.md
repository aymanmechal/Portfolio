---
name: Portfolio d'Ayman Mechal
description: DA Ay (ma-da) appliquée au portfolio ; source de vérité : C:/Users/ayman/Desktop/Projets/ma-da/DA.md
colors:
  bg: "#FBE2D3"
  surface: "#FFF6EF"
  sunk: "#F6D3C0"
  line: "#F0CDB9"
  ink: "#2B1B14"
  muted: "#6E5246"
  accent: "#FF6B45"
  accent-ink: "#A4381A"
  on-accent: "#2A1004"
  accent-soft: "#FFD2BF"
  mint: "#1A6B4F"
  mint-fill: "#5FD3A6"
  danger: "#B4234F"
  dark-bg: "#1C1512"
  dark-surface: "#261D18"
  dark-sunk: "#17110E"
  dark-line: "#3A2C25"
  dark-ink: "#F4E9DE"
  dark-muted: "#B5A193"
  dark-accent: "#FF7650"
  dark-accent-ink: "#FF9A7A"
typography:
  title-xl:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, sans-serif"
    fontSize: "clamp(44px, 6vw, 80px)"
    fontWeight: 700
    lineHeight: 0.95
    letterSpacing: "-0.025em"
  title-lg:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, sans-serif"
    fontSize: "34px"
    fontWeight: 700
    letterSpacing: "-0.025em"
  title-md:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, sans-serif"
    fontSize: "26px"
    fontWeight: 700
  title-sm:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, sans-serif"
    fontSize: "20px"
    fontWeight: 700
  text-lg:
    fontFamily: "Instrument Sans, ui-sans-serif, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.5
  text-md:
    fontFamily: "Instrument Sans, ui-sans-serif, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.55
  text-sm:
    fontFamily: "Instrument Sans, ui-sans-serif, sans-serif"
    fontSize: "13px"
    fontWeight: 500
rounded:
  xs: "6px"
  ctl: "10px"
  card: "12px"
  win: "18px"
  pill: "999px"
spacing:
  s1: "4px"
  s2: "8px"
  s3: "12px"
  s4: "16px"
  s5: "24px"
  s6: "32px"
  s7: "48px"
  s8: "72px"
  s9: "112px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.ctl}"
    padding: "10px 16px"
  button-soft:
    backgroundColor: "color-mix(in srgb, #2B1B14 7%, transparent)"
    textColor: "{colors.ink}"
    rounded: "{rounded.ctl}"
    padding: "10px 16px"
  chip:
    backgroundColor: "{colors.sunk}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xs}"
    padding: "4px 10px"
  tag:
    backgroundColor: "{colors.accent-soft}"
    textColor: "{colors.accent-ink}"
    rounded: "{rounded.pill}"
    padding: "3px 10px"
---

# Design System : portfolio d'Ayman Mechal

## Overview

La DA **Ay** d'Ayman (dossier `ma-da`), appliquée sans variante : « l'OS d'Apple et Arc, en plus chaud ». Fond pêche, un seul corail pour l'action principale, titres en Bricolage Grotesque, texte en Instrument Sans. Le portfolio est un bureau : les projets phares apparaissent comme de vraies fenêtres et de vrais panneaux d'app, avec leurs captures. En cas de doute, `ma-da/DA.md` fait foi ; ce fichier n'en est que l'application au portfolio.

## Colors

Jetons copiés tels quels de `DA.md` (section 12) dans `app/assets/scss/main.scss`, en clair et en sombre (`[data-theme]` posé avant le rendu, sinon `prefers-color-scheme`). Tailwind v3 lit les mêmes variables (`tailwind.config.js`). Le corail sert au bouton principal de chaque écran et au focus ; `accent-ink` aux liens et petites icônes. La menthe ne sert qu'à la pastille « disponible » et au message de copie réussie.

## Typography

Polices embarquées depuis `ma-da/fonts` (woff2 variables, licence OFL) dans `app/assets/fonts`. Titres Bricolage 700, approche -0,025em ; texte Instrument Sans 400, libellés 500, boutons 600. Chiffres en `tabular-nums` (années, dates). Pas de sur-titre, pas de texte en dégradé.

## Layout

Conteneur `.wrap` de 1200 px, marges 32 px (16 px sous 640 px). Sections espacées de 112 px (72 px sur téléphone), titres de section en title-lg avec une phrase d'intro en muted. Projets phares : texte et captures côte à côte (Lueur) ou texte en deux colonnes au-dessus de captures pleine largeur (AyBar, Cintré). Sous 900 px, les panneaux et écrans de téléphone défilent horizontalement (scroll-snap). Listes séparées par des filets `line`.

## Elevation & Depth

Contenu plat : surfaces et creux séparés par la couleur. Ombres brunes décalées (`--shadow-2` panneaux de contact et lien « projet suivant » au survol, `--shadow-3` fenêtre AyBar du héros et écrans Cintré). Une seule élévation par élément : en sombre, un filet `line` remplace l'ombre. Verre dépoli seulement sur la barre du haut, la bulle de copie et le bouton lecture/pause de la vidéo.

## Shapes

Rayons Ay : 6 px (chips), 10 px (boutons, champs, lignes survolées), 12 px (panneaux, lignes de projet), 18 px (fenêtres, scènes de captures), pilule pour les étiquettes seulement. Logos de projet : système Ay (carré 256, rx 58, A « tente bombée » + un élément corail), dessinés en SVG inline dans `AyLogo.vue`.

## Components

- **Bouton principal** : corail, texte `on-accent`, s'enfonce à 96 % avec rebond. Un seul par écran.
- **Bouton doux / discret** : fond encre à 7 % ou transparent, survol à 11 % / 6 %.
- **Fenêtre** (`.hero__window`) : barre de titre avec logo du projet, contenu réel (vidéo AyBar), coins 18 px, ombre 3.
- **Scène de captures** (`ProjectShots`) : fond `sunk`, coins 18 px ; panneaux AyBar en contraste inverse (panneau sombre sur site clair et inversement), fenêtres Lueur, écrans Cintré décalés.
- **Ligne de projet** (`.row`) : année, titre et extrait, 3 chips, contexte, flèche ; survol en `surface`.
- **Bulle** (`.toast`) : verre dépoli, monte de 16 px avec rebond, repart seule après 4 s.

## Do's and Don'ts

### Do:
- **Do** montrer des captures réelles des apps, jamais de maquette inventée.
- **Do** garder un seul bouton corail par écran.
- **Do** respecter `prefers-reduced-motion` : pas de lecture auto de la vidéo, animations instantanées.

### Don't:
- **Don't** utiliser du blanc pur, du gris froid, du bleu ou du violet.
- **Don't** faire de grille de cartes identiques ni de barres de compétences.
- **Don't** écrire de phrase drôle sans validation d'Ayman.
