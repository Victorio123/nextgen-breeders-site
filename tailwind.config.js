/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#e7f1ff',
          100: '#cfe3ff',
          500: '#0b4a8f',
          600: '#0a3f7a',
          700: '#093567'
        }
      }
    },
  },
  plugins: [],
}
