/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#10b981',
        primaryLight: '#9ef0f5',
        primaryDark: '#059669',
        sidebarHover: '#9ef0f5',
        navBg: 'linear-gradient(135deg, #059669 0%, #10b981 100%)'
      }
    },
  },
  plugins: [],
}