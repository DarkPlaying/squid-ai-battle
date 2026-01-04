/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        squid: {
          pink: '#ed1b76', // The iconic hot pink
          green: '#037a76', // The tracksuit green/teal
          dark: '#0e0e0e', // Deep background
          card: '#1a1a1a', // Card background
          text: '#ffffff',
          gold: '#ffd700', // For leaderboard/wins
        }
      },
      fontFamily: {
        squid: ['"Zen Dots"', 'cursive', 'sans-serif'], // Futuristic/Gamey font
        sans: ['"Montserrat"', 'sans-serif'],
      },
      animation: {
        'pulse-pink': 'pulsePink 2s infinite',
      },
      keyframes: {
        pulsePink: {
          '0%, 100%': { boxShadow: '0 0 10px #ed1b76' },
          '50%': { boxShadow: '0 0 25px #ed1b76, 0 0 50px #ed1b76' },
        }
      }
    },
  },
  plugins: [],
}
