/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: '#063E87',
          navydark: '#042B5F',
          navyink: '#06203F',
          red: '#C8193F',
          yellow: '#FFC400',
          green: '#1F9D55',
          greendark: '#17804A',
          sky: '#EAF1FB',
        },
        ink: '#0E1B2E',
        paper: '#FAF8F4',
        sand: '#F1ECE3',
        line: '#E5DFD4',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'Georgia', 'serif'],
      },
      maxWidth: { site: '76rem' },
    },
  },
  plugins: [],
}
