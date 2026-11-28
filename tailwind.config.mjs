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
        white: '#FBF8F1',
        slate: {
          50: '#FBF8F1', 100: '#F2EFE7', 200: '#F2EFE7', 300: '#F7F4EE',
          400: '#132B2C', 500: '#132B2C', 600: '#132B2C', 700: '#132B2C',
          800: '#132B2C', 900: '#132B2C',
        },
        blue: { 50: '#F2EFE7', 600: '#B4562F', 700: '#132B2C' },
        green: { 50: '#F2EFE7', 100: '#F2EFE7', 500: '#132B2C', 600: '#132B2C', 700: '#132B2C' },
        red: { 50: '#F2EFE7', 200: '#F2B48F', 500: '#C4643A', 600: '#B4562F', 700: '#94451F' },
        brand: {
          navy: '#132B2C',
          red: '#B4562F',
          redDark: '#94451F',
          white: '#FFFFFF',
          light: '#F2EFE7',
        },
        action: {
          DEFAULT: '#B4562F',
          hover: '#94451F',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        heading: ['Fraunces', 'Georgia', 'serif'],
        serif: ['Fraunces', 'Georgia', 'serif'],
      },
    },
  },
  // HIER IST DIE ÄNDERUNG: Das Plugin aktivieren
  plugins: [
    require('@tailwindcss/typography'),
  ],
}