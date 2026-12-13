import { projects as projectsData, type Project } from '~/data/projects'

export type { Project, Shot, LogoMark, ProjectContext } from '~/data/projects'

export const useProjectsStore = defineStore('projects', {
  state: () => ({
    projects: projectsData as Project[]
  }),
  getters: {
    featured: (state) => state.projects.filter((p) => p.featured),
    others: (state) => state.projects.filter((p) => !p.featured),
    getBySlug: (state) => (slug: string) => state.projects.find((p) => p.slug === slug),
    /** Projet suivant (boucle sur le premier). */
    getNext: (state) => (slug: string) => {
      const index = state.projects.findIndex((p) => p.slug === slug)
      if (index < 0) return undefined
      return state.projects[(index + 1) % state.projects.length]
    }
  }
})
