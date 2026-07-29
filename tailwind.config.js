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
        // Semantic text/bg tokens map to the same CSS variables used by the
        // hand-built classes, so utilities and primitives stay in sync.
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
          // Semantic aliases (used as e.g. `text-imperium-muted`)
          muted: "#a89968",
          dim: "#6b6b5f",
        },
      },
      fontFamily: {
        display: ["var(--font-cinzel)", "Cinzel", "Times New Roman", "serif"],
        body: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "Consolas", "monospace"],
      },
      // 8px-base spacing scale (design system §4)
      spacing: {
        1: "4px",
        2: "8px",
        3: "12px",
        4: "16px",
        5: "24px",
        6: "32px",
        7: "48px",
        8: "64px",
        9: "96px",
      },
      borderRadius: {
        sm: "6px",
        md: "10px",
        lg: "16px",
        xl: "24px",
      },
      boxShadow: {
        gold: "0 8px 24px -8px rgba(212, 175, 55, 0.5)",
        "gold-lg": "0 12px 32px -8px rgba(212, 175, 55, 0.65)",
        blood: "0 8px 24px -8px rgba(139, 0, 0, 0.5)",
      },
      transitionTimingFunction: {
        imperium: "cubic-bezier(0.4, 0, 0.2, 1)",
      },
      transitionDuration: {
        DEFAULT: "280ms",
      },
      maxWidth: {
        content: "1240px",
      },
    },
  },
  plugins: [],
};
