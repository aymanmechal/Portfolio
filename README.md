# Portfolio d'Ayman Mechal

Mon CV en ligne : https://aymanmechal.github.io/Portfolio/

Nuxt 4, Vue 3, Tailwind CSS, Pinia et @nuxtjs/i18n (français par défaut, anglais sous `/en`). Le site suit Ay, ma direction artistique (`DESIGN.md`), en thème clair et sombre.

## Lancer

```bash
npm install
npm run dev        # http://localhost:3000
npm run generate   # site statique dans .output/public
```

## Où modifier quoi

| Quoi | Où |
|---|---|
| Liste des projets, liens, captures | `app/data/projects.ts` |
| Textes des projets (FR / EN) | `i18n/locales/{fr,en}/projects.json` |
| Compétences | `app/data/skills.ts` et `i18n/locales/{fr,en}/skills.json` |
| Coordonnées et CV | `app/data/contact.ts`, `public/cv/` |
| Jetons de la DA | `app/assets/scss/main.scss` |

Les captures viennent des apps elles-mêmes : AyBar (dépôt aybar-site, mode simulé), Lueur (dépôt Lueur) et Cintré (app en ligne, mode démo). Leur origine est notée dans le fichier `.json` à côté de chaque image.

## Publication

Chaque push sur `main` génère le site et le publie sur GitHub Pages (`.github/workflows/deploy.yml`).
Sous Windows, `nuxi generate` avec `NUXT_APP_BASE_URL=/Portfolio/` échoue sur la page `/en` (EISDIR) ; la génération sous Linux, dans la CI, fonctionne.
