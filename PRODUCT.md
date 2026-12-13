# Product

<!-- impeccable:product-schema 1 -->

> Rédigé sans entretien (pas d'outil de question dans cette session) à partir du dépôt, du CV, des dépôts GitHub publics et de la demande d'Ayman du 12/12/2026. Les faits marqués *(déduit)* sont à confirmer.

## Platform

web

## Users

- Recruteurs, tuteurs d'alternance et développeurs d'entreprises à Bordeaux et en Nouvelle-Aquitaine qui reçoivent la candidature d'Ayman et ouvrent le lien depuis un mail ou LinkedIn, souvent sur ordinateur, parfois sur téléphone *(déduit)*.
- Leur travail : juger en quelques minutes si Ayman sait livrer du logiciel, puis le contacter ou télécharger son CV.

## Product Purpose

Portfolio personnel d'Ayman Mechal, étudiant en Bachelor Développement Informatique (B3) à Sup de Vinci Bordeaux, qui cherche une alternance de développeur full stack (rythme 2 semaines école / 2 semaines entreprise, disponible tout de suite ou en M1 à partir d'août 2027). Réussite : un recruteur voit des projets réels, comprend ce qu'Ayman a construit, et le contacte.

## Positioning

Ayman publie de vrais logiciels qu'on installe et qui se mettent à jour : AyBar (dock qui remplace la barre des tâches Windows, Electron, versions publiées sur GitHub), Lueur (pilote de LED en Python avec OpenRGB, installeur et API locale), Cintré (garde-robe en PWA React + TypeScript, testée avec Vitest et Playwright). Les projets d'école (API Barça Tickets, Cerealis, DonjonPAD, Bibliothèque) complètent.

## Operating Context

- Site statique Nuxt 4 généré et publié sur GitHub Pages (https://aymanmechal.github.io/Portfolio/) à chaque push sur `main`.
- Bilingue : français par défaut, anglais sous `/en`.
- Ayman ne teste pas en local : le travail fini est publié.

## Capabilities and Constraints

- Pages : accueil (projets, compétences, parcours, contact), une page par projet, contact.
- CV PDF dans `public/cv/CV_Ayman_Mechal.pdf`.
- Pas de formulaire d'envoi : contact par mail, téléphone, LinkedIn, GitHub.
- Stack existante conservée : Nuxt 4, Vue 3, Tailwind CSS, Pinia, @nuxtjs/i18n.

## Brand Commitments

- Direction artistique personnelle **Ay** (`C:/Users/ayman/Desktop/Projets/ma-da`, copiée dans `DESIGN.md`) : obligatoire et non négociable.
- Système de logo Ay : un A commun et un seul élément corail par projet (Portfolio = petit cadre au cœur, AyBar = barre au socle, Cintré = crochet, Lueur = rayons).
- Ton : tutoiement dans l'interface des apps ; sur le portfolio Ayman parle à la première personne. Phrases courtes, pas d'émoji, pas d'enthousiasme forcé. Tout humour doit être validé par Ayman.

## Evidence on Hand

- Captures réelles d'AyBar (site aybar-site, mode simulé), de Lueur (docs du dépôt) et de Cintré (app en ligne, mode démo) dans `public/images/projects/`.
- Mesures publiées dans les README (CPU, mémoire d'AyBar et de Lueur) : à citer telles quelles, avec leur contexte.
- Pas de témoignage, pas d'expérience en entreprise, pas de chiffre d'utilisateurs : ne jamais en inventer.

## Product Principles

1. Montrer le logiciel qui tourne avant d'en parler.
2. Chaque affirmation se vérifie dans un dépôt public.
3. Le recruteur trouve le contact et le CV en un geste, depuis n'importe où.
4. Les projets les plus récents et les plus aboutis passent en premier.

## Accessibility & Inclusion

Contraste AA en clair et en sombre, navigation au clavier, `prefers-reduced-motion` respecté (exigences de la DA Ay).
