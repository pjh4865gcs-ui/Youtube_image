/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./App.tsx",
    "./index.tsx"
  ],
  theme: {
    extend: {
      colors: {
        charcoal: '#1A1A1A',
        'neon-red': '#FF3B3B',
      },
      boxShadow: {
        'neon': '0 0 10px #FF3B3B, 0 0 20px #FF3B3B',
      }
    },
  },
  plugins: [],
  corePlugins: {
    preflight: true,
  }
}
