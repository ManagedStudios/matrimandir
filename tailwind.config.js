/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'warm-orange': '#F59E0B',
        'warm-red': '#EF4444',
        'warm-yellow': '#FCD34D',
        'deep-saffron': '#FF9933', // India flag saffron
        'india-green': '#138808', // India flag green
        'bengal-red': '#D32F2F', // Traditional Bengali red
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
