import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        printemps: {
          DEFAULT: "#4ade80",
          dark: "#16a34a",
          light: "#f0fdf4",
        },
        ete: {
          DEFAULT: "#fb923c",
          dark: "#ea580c",
          light: "#fff7ed",
        },
        automne: {
          DEFAULT: "#f59e0b",
          dark: "#b45309",
          light: "#fffbeb",
        },
        hiver: {
          DEFAULT: "#60a5fa",
          dark: "#2563eb",
          light: "#eff6ff",
        },
      },
      animation: {
        "fade-in": "fadeIn 0.4s ease-in-out",
        "slide-up": "slideUp 0.4s ease-out",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
