// Compétences : textes dans i18n/locales/{fr,en}/skills.json sous skills.items.<key>.
// `projects` = slugs des projets où la compétence se voit.
export const skills = [
  { key: 'languages', tools: ['Java', 'Python', 'C#', 'PHP', 'JavaScript', 'TypeScript', 'SQL'], projects: [] },
  { key: 'front', tools: ['Vue 3', 'Nuxt', 'React 19', 'TypeScript', 'Tailwind CSS', 'Pinia'], projects: ['cintre', 'cerealis', 'portfolio'] },
  { key: 'back', tools: ['Express 5', 'FastAPI', 'TypeORM', 'SQLite', 'zod', 'JWT', 'PHP'], projects: ['barca-tickets', 'cerealis'] },
  { key: 'desktop', tools: ['Electron', 'Python', 'C# / .NET', 'Avalonia', 'PowerShell', 'PyInstaller'], projects: ['aybar', 'lueur', 'donjonpad'] },
  { key: 'data', tools: ['NumPy', 'scikit-learn', 'CSV', 'JSON'], projects: ['cerealis', 'lueur'] },
  { key: 'delivery', tools: ['Vitest', 'Playwright', 'pytest', 'Git', 'GitHub Actions', 'Docker Compose'], projects: ['cintre', 'aybar', 'bibliotheque'] },
  { key: 'methods', tools: ['Agile / Scrum', 'Clean Architecture', 'POO'], projects: ['bibliotheque', 'barca-tickets'] }
]
