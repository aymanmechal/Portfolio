// Données projets pures (aucune dépendance Pinia / Nuxt) : utilisées par le store,
// le sitemap serveur et nuxt.config. Textes localisés : i18n/locales/{fr,en}/projects.json
// sous projects.items.<slug>. L'ordre du tableau = ordre d'affichage.

export type ProjectContext = 'personal' | 'school' | 'team'

/** Élément corail du système de logo Ay (public/logos/<mark>.svg) */
export type LogoMark = 'aybar' | 'lueur' | 'cintre' | 'portfolio'

export interface Shot {
  /** Capture affichée en thème clair (chemin dans public/) */
  src: string
  /** Variante affichée en thème sombre */
  dark?: string
  width: number
  height: number
}

/** Mise en scène des captures : panneaux flottants, fenêtres d'app ou écrans de téléphone */
export type ShotLayout = 'panels' | 'windows' | 'phones'

export interface Project {
  slug: string
  title: string
  year: number
  context: ProjectContext
  /** Projets phares : affichés en fenêtre sur l'accueil */
  featured: boolean
  logo?: LogoMark
  stack: string[]
  links: {
    repo: string
    site?: string
    download?: string
  }
  layout?: ShotLayout
  /** Textes alternatifs dans projects.items.<slug>.shots, même ordre */
  shots: Shot[]
}

const img = (path: string) => `/images/projects/${path}`

// Les panneaux d'AyBar sont en contraste inverse, comme sur aybar-site :
// panneau sombre sur le site clair, panneau clair sur le site sombre. Fichiers @2x.
const aybarPanel = (name: string, width: number, height: number): Shot => ({
  src: img(`aybar/${name}-dark@2x.webp`),
  dark: img(`aybar/${name}-light@2x.webp`),
  width,
  height
})

const cintreScreen = (name: string): Shot => ({
  src: img(`cintre/${name}-light.webp`),
  dark: img(`cintre/${name}-dark.webp`),
  width: 780,
  height: 1688
})

export const projects: Project[] = [
  {
    slug: 'aybar',
    title: 'AyBar',
    year: 2026,
    context: 'personal',
    featured: true,
    logo: 'aybar',
    stack: ['Electron', 'JavaScript', 'PowerShell', 'C#', 'electron-builder', 'GitHub Actions'],
    links: {
      repo: 'https://github.com/aymanmechal/AyBar',
      site: 'https://aymanmechal.github.io/aybar-site/',
      download: 'https://github.com/aymanmechal/AyBar/releases/latest'
    },
    layout: 'panels',
    shots: [
      aybarPanel('media', 680, 1208),
      aybarPanel('claude', 836, 820),
      aybarPanel('settings', 836, 1208),
      aybarPanel('notes', 792, 930),
      aybarPanel('network', 748, 1208),
      aybarPanel('screentime', 836, 1208)
    ]
  },
  {
    slug: 'lueur',
    title: 'Lueur',
    year: 2026,
    context: 'personal',
    featured: true,
    logo: 'lueur',
    stack: ['Python', 'OpenRGB', 'NumPy', 'pywebview', 'PyInstaller', 'Inno Setup'],
    links: {
      repo: 'https://github.com/aymanmechal/Lueur',
      site: 'https://aymanmechal.github.io/Lueur/',
      download: 'https://github.com/aymanmechal/Lueur/releases/latest'
    },
    layout: 'windows',
    shots: [
      { src: img('lueur/ambiance.webp'), width: 1200, height: 800 },
      { src: img('lueur/appareils.webp'), width: 1200, height: 800 },
      { src: img('lueur/effets.webp'), width: 1200, height: 800 }
    ]
  },
  {
    slug: 'cintre',
    title: 'Cintré',
    year: 2026,
    context: 'school',
    featured: true,
    logo: 'cintre',
    stack: ['React 19', 'TypeScript', 'Vite', 'CSS Modules', 'IndexedDB', 'Vitest', 'Playwright', 'PWA'],
    links: {
      repo: 'https://github.com/aymanmechal/cintre-app',
      site: 'https://aymanmechal.github.io/cintre/'
    },
    layout: 'phones',
    shots: [cintreScreen('accueil'), cintreScreen('garde-robe'), cintreScreen('tenues'), cintreScreen('calendrier')]
  },
  {
    slug: 'barca-tickets',
    title: 'Barça Tickets',
    year: 2026,
    context: 'school',
    featured: false,
    stack: ['Express 5', 'TypeScript', 'TypeORM', 'SQLite', 'zod', 'JWT', 'Swagger'],
    links: { repo: 'https://github.com/aymanmechal/barca-tickets-api' },
    shots: []
  },
  {
    slug: 'cerealis',
    title: 'Cerealis',
    year: 2026,
    context: 'personal',
    featured: false,
    stack: ['Vue 3', 'TypeScript', 'Tailwind CSS', 'Python', 'FastAPI', 'SQLite', 'scikit-learn', 'Docker Compose'],
    links: { repo: 'https://github.com/aymanmechal/Cerealis' },
    shots: []
  },
  {
    slug: 'donjonpad',
    title: 'DonjonPAD',
    year: 2025,
    context: 'personal',
    featured: false,
    stack: ['C#', '.NET', 'Avalonia'],
    links: { repo: 'https://github.com/aymanmechal/DonjonPAD' },
    shots: []
  },
  {
    slug: 'bibliotheque',
    title: 'Bibliothèque',
    year: 2025,
    context: 'team',
    featured: false,
    stack: ['Python', 'Tkinter', 'pytest', 'JSON'],
    links: { repo: 'https://github.com/aymanmechal/library' },
    shots: []
  },
  {
    slug: 'portfolio',
    title: 'Portfolio',
    year: 2026,
    context: 'school',
    featured: false,
    logo: 'portfolio',
    stack: ['Nuxt 4', 'Vue 3', 'Tailwind CSS', 'Pinia', '@nuxtjs/i18n', 'GitHub Pages'],
    links: { repo: 'https://github.com/aymanmechal/Portfolio' },
    shots: []
  }
]
