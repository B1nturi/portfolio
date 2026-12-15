/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
        body: ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
      },
      colors: {
        accent: {
          DEFAULT: '#00D4AA',
          dark: '#00B894',
          light: '#55EFC4',
        },
        surface: {
          dark: '#0B0F19',
          'dark-2': '#111827',
          'dark-3': '#1F2937',
          light: '#F8FAFC',
          'light-2': '#F1F5F9',
          'light-3': '#E2E8F0',
        },
      },
    },
  },
  plugins: [],
}
