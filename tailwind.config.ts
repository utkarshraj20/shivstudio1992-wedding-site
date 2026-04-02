import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        background: "#0F172A",
        accent: "#D4AF37",
        surface: "#111C33"
      },
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "sans-serif"
        ],
        serif: [
          "Playfair Display",
          "ui-serif",
          "Georgia",
          "serif"
        ]
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(212, 175, 55, 0.2), 0 24px 80px rgba(15, 23, 42, 0.65)"
      }
    }
  },
  plugins: []
};

export default config;
