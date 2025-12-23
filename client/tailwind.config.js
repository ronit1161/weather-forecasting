/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class', // Enable dark mode
  theme: {
    extend: {
      colors: {
        primary: '#3b82f6', // Example blue
        secondary: '#64748b',
        dark: '#0f172a',
        light: '#f8fafc'
      }
    },
  },
  plugins: [],
}
