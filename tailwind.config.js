/** @type {import('tailwindcss').Config} */
// Jetons de la DA Ay (ma-da/DA.md, section 13, version Tailwind v3) : les valeurs vivent dans main.scss.
export default {
  content: ['./app/**/*.{vue,js,ts}'],
  theme: {
    extend: {
      colors: {
        bg: 'var(--bg)',
        surface: 'var(--surface)',
        sunk: 'var(--sunk)',
        line: 'var(--line)',
        ink: 'var(--ink)',
        muted: 'var(--muted)',
        accent: 'var(--accent)',
        'accent-ink': 'var(--accent-ink)',
        'on-accent': 'var(--on-accent)',
        'accent-soft': 'var(--accent-soft)',
        mint: 'var(--mint)'
      },
      fontFamily: {
        display: ['var(--font-display)'],
        sans: ['var(--font-text)']
      },
      borderRadius: {
        ctl: 'var(--r-ctl)',
        card: 'var(--r-card)',
        win: 'var(--r-win)'
      },
      boxShadow: {
        1: 'var(--shadow-1)',
        2: 'var(--shadow-2)',
        3: 'var(--shadow-3)'
      }
    }
  },
  corePlugins: { container: false },
  plugins: []
}
