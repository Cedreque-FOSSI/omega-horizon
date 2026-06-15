/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#16a34a", // Vert énergie (Green 600)
        secondary: "#ea580c", // Orange (Orange 600)
        dark: "#0f172a", // Noir/Slate 900
      }
    },
  },
  plugins: [],
}
