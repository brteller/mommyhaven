/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        // Mommy Haven brand palette — warm plum + brand pink
        plum: {
          DEFAULT: '#7A2E5D',
          dark: '#5E2247',
          deep: '#431834',
          soft: '#9C4C7E',
        },
        pink: {
          DEFAULT: '#E27AAE',
          dark: '#D45B98',
          soft: '#F6D6E6',
          blush: '#FBEDF4',
        },
        gold: {
          DEFAULT: '#E4B24A',
          dark: '#C9962E',
        },
        cream: '#FBF7F2',
        ink: '#2E2430',
        muted: '#6B6070',
      },
      fontFamily: {
        heading: ['var(--font-heading)', 'Georgia', 'serif'],
        sans: ['var(--font-body)', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 40px -12px rgba(122, 46, 93, 0.18)',
        card: '0 4px 24px -8px rgba(122, 46, 93, 0.15)',
      },
    },
  },
  plugins: [],
}
