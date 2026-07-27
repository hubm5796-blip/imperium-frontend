/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx}",
    "./src/components/**/*.{js,ts,jsx,tsx}",
    "./src/app/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        imperium: {
          black: "#0a0a0a",
          onyx: "#121212",
          charcoal: "#1a1917",
          gold: "#d4af37",
          "gold-light": "#e8c563",
          "gold-dark": "#b8923d",
          marble: "#f5f1e8",
          blood: "#8b0000",
          "blood-light": "#a52a2a",
        },
      },
      fontFamily: {
        display: ["Cinzel", "Times New Roman", "serif"],
        body: ["Inter", "system-ui", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "Consolas", "monospace"],
      },
      boxShadow: {
        gold: "0 8px 24px -8px rgba(212, 175, 55, 0.5)",
        blood: "0 8px 24px -8px rgba(139, 0, 0, 0.5)",
      },
    },
  },
  plugins: [],
};
