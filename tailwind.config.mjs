/** @type {import('tailwindcss').Config} */
export default {
  // WICHTIG: Die Pfade wurden erweitert, damit Tailwind ALLE verwendeten
  // Klassen findet und den ungenutzten Code (Purge) entfernt.
  content: [
    './src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}',
    './node_modules/astro-layouts/**/*.{js,ts,jsx,tsx}',
    './node_modules/@astrojs/**/*.{js,ts}',
    './public/**/*.html'
  ],
  theme: {
    extend: {
      colors: {
        white: '#FFFDF7',
        slate: {
          50: '#FBF6E9', 100: '#F5EBD4', 200: '#F5EBD4', 300: '#FFFDF7',
          400: '#0C1A31', 500: '#0C1A31', 600: '#0C1A31', 700: '#0C1A31',
          800: '#0C1A31', 900: '#0C1A31',
        },
        blue: { 50: '#F5EBD4', 600: '#735017', 700: '#0C1A31' },
        green: { 50: '#F5EBD4', 100: '#F5EBD4', 500: '#0C1A31', 600: '#0C1A31', 700: '#0C1A31' },
        red: { 50: '#F5EBD4', 200: '#F3CE88', 500: '#996C26', 600: '#735017', 700: '#735017' },
        brand: {
          gold: '#F3CE88',
          navy: '#0C1A31',
          red: '#735017',
          redDark: '#735017',
          white: '#FFFFFF',
          light: '#F5EBD4',
        },
        action: {
          DEFAULT: '#735017',
          hover: '#735017',
        }
      },
      fontFamily: {
        sans: ['Segoe UI', 'system-ui', 'sans-serif'],
        heading: ['Georgia', 'serif'],
        serif: ['Georgia', 'serif'],
      },
    },
  },
  // HIER IST DIE ÄNDERUNG: Das Plugin aktivieren
  plugins: [
    require('@tailwindcss/typography'),
  ],
}