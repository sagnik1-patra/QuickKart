/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class', // Enables class-based dark mode toggles!
  theme: {
    extend: {
      colors: {
        brand: {
          light: '#22c55e', // fresh brand green
          DEFAULT: '#16a34a',
          dark: '#15803d',
          glow: '#4ade80'
        },
        wallet: {
          light: '#f59e0b', // gold/amber for money operations
          DEFAULT: '#d97706',
          dark: '#b45309'
        },
        accent: {
          light: '#f43f5e', // rose for sales, discounts, alerts
          DEFAULT: '#e11d48',
          dark: '#be123c'
        },
        slate: {
          850: '#172033'
        }
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce-slow': 'bounce 2s infinite',
      }
    },
  },
  plugins: [],
}
