/** @type {import("tailwindcss").Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx}",
    "./src/components/**/*.{js,ts,jsx,tsx}",
    "./src/app/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        imperiumDark: "#0f0e0c",
        imperiumGold: "#d4a54f",
        imperiumCream: "#f5f1e8",
        imperiumCharcoal: "#1a1917",
        imperiumRed: "#cc3333",
      },
    },
  },
  plugins: [],
};
