/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        sand: {
          50: '#FBFBF9',
          100: '#F8F7F4',
          200: '#F2F0EB',
          300: '#E6E2D9',
          400: '#D4CEC2',
        },
        sage: {
          50: '#F2F7F6',
          100: '#E1ECEA',
          200: '#C5DBD7',
          400: '#76A19A',
          500: '#4F7B75',
          600: '#365853',
          700: '#2A4541',
        },
        clay: {
          50: '#FAF5F1',
          100: '#F1E5DC',
          400: '#D0A384',
          500: '#C28F6D',
          600: '#8A5E41',
        },
        dusk: {
          50: '#F3F4F7',
          100: '#E4E7EE',
          400: '#98A1B3',
          500: '#7A8499',
          600: '#4F5768',
        },
        ink: {
          DEFAULT: '#2C302E',
          muted: '#4E5652',
          subtle: '#56605B',
        },
      },
      fontFamily: {
        sans: ['"DM Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['"Newsreader"', 'Georgia', 'serif'],
      },
      boxShadow: {
        soft: '0 2px 12px rgba(44, 48, 46, 0.04)',
        card: '0 4px 24px rgba(44, 48, 46, 0.05)',
      },
    },
  },
  plugins: [],
};
