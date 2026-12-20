/** Colors live here: change the palette once and the whole site follows. */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
      colors: {
        ink: { 950: "#070b16", 900: "#0b1222", 800: "#111a30", 700: "#1a2542" },
        teal: { 300: "#5eead4", 400: "#2dd4bf", 500: "#14b8a6" },
        blush: { 200: "#fbcfe8", 300: "#f9a8d4", 400: "#f472b6" },
        amber: { 300: "#fcd34d" },
      },
    },
  },
  plugins: [],
};
