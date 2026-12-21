/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./src/**/*.{js,ts,jsx,tsx}", "./index.html"],
  theme: {
    extend: {
      colors: {
        // Azul de base: fondos, textos y bordes.
        ink: {
          50: "#f5f7fc",
          100: "#e9edf7",
          200: "#d9dff0",
          300: "#c3cbe6",
          400: "#a3aed3",
          500: "#6b78a8",
          600: "#4f5c8f",
          700: "#3f4d8a",
          800: "#2b3870",
          900: "#1c2757",
          950: "#141d44",
        },
        // Rosa de la cantera de Morelia: acento.
        cantera: {
          50: "#fdf3f1",
          100: "#fbe3df",
          200: "#f6c9c1",
          300: "#eea99d",
          400: "#e0877a",
          500: "#c9665a",
          600: "#ae4c43",
          700: "#8f3a35",
          800: "#75302e",
          900: "#5f2a29",
        },
      },
      fontFamily: {
        sans: ['"Bricolage Grotesque Variable"', "ui-sans-serif", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
}
