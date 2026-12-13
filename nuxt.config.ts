import { projects } from './app/data/projects'

// URL publique du site (canonical, hreflang, sitemap, JSON-LD).
// En production : NUXT_PUBLIC_SITE_URL=https://votre-domaine.tld
const siteUrl = (process.env.NUXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/$/, '')

// Sous-dossier de déploiement (GitHub Pages : /Portfolio/). Lu aussi par Nuxt au runtime.
const baseURL = process.env.NUXT_APP_BASE_URL || '/'

const prerenderRoutes = ['', '/en'].flatMap((prefix) => [
  prefix || '/',
  `${prefix}/contact`,
  ...projects.map((project) => `${prefix}/projects/${project.slug}`)
])

// Thème posé avant le premier rendu : choix enregistré, sinon celui du système.
const themeScript = `try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark')t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.dataset.theme=t}catch(e){}`

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  runtimeConfig: {
    public: {
      siteUrl
    }
  },

  app: {
    head: {
      htmlAttrs: { lang: 'fr' },
      titleTemplate: '%s',
      title: 'Ayman Mechal',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Ayman Mechal, étudiant développeur full stack à Bordeaux : AyBar, Lueur, Cintré et ses projets d\'école.' },
        { name: 'author', content: 'Ayman Mechal' },
        { name: 'theme-color', content: '#FBE2D3', media: '(prefers-color-scheme: light)' },
        { name: 'theme-color', content: '#1C1512', media: '(prefers-color-scheme: dark)' },
        { name: 'color-scheme', content: 'light dark' },
        { property: 'og:site_name', content: 'Ayman Mechal' },
        { property: 'og:type', content: 'website' }
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: `${baseURL}favicon.svg` },
        { rel: 'apple-touch-icon', href: `${baseURL}apple-touch-icon.png` }
      ],
      script: [{ innerHTML: themeScript, tagPosition: 'head' }]
    },
    pageTransition: { name: 'page', mode: 'out-in' }
  },

  nitro: {
    prerender: {
      crawlLinks: true,
      routes: [...prerenderRoutes, '/sitemap.xml']
    }
  },

  css: ['~/assets/scss/main.scss'],

  components: {
    dirs: [{ path: '~/components', pathPrefix: false }]
  },

  modules: ['@nuxt/icon', '@pinia/nuxt', '@nuxtjs/i18n'],

  // Icônes Phosphor embarquées dans le bundle : le site est statique, sans serveur d'icônes.
  icon: {
    mode: 'svg',
    serverBundle: 'local',
    clientBundle: { scan: true }
  },

  postcss: {
    plugins: {
      tailwindcss: {}
    }
  },

  i18n: {
    // Origine seule : i18n ajoute lui-même app.baseURL au chemin.
    baseUrl: new URL(siteUrl).origin,
    langDir: 'locales/',
    strategy: 'prefix_except_default',
    defaultLocale: 'fr',
    locales: ['fr', 'en'].map((code) => ({
      code,
      language: code === 'fr' ? 'fr-FR' : 'en-US',
      name: code === 'fr' ? 'Français' : 'English',
      files: ['common', 'header', 'home', 'projects', 'skills', 'parcours', 'contact', 'seo'].map(
        (file) => `${code}/${file}.json`
      )
    }))
  }
})
