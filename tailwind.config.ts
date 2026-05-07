import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Segoe UI", "Tahoma", "Arial", "system-ui", "sans-serif"],
        display: ["Trebuchet MS", "Segoe UI", "Tahoma", "Arial", "sans-serif"]
      },
      colors: {
        ink: {
          950: "#070707",
          900: "#0a0a0a",
          850: "#101010",
          800: "#131313",
          700: "#1c1b1b",
          600: "#2a2827"
        },
        flame: {
          300: "#ffb693",
          500: "#ff6b00",
          700: "#a04100"
        },
        gold: {
          300: "#ffe088",
          500: "#e9c349",
          700: "#af8d11"
        }
      },
      boxShadow: {
        glow: "0 0 40px rgba(255, 107, 0, 0.18)",
        panel: "0 24px 80px rgba(0, 0, 0, 0.35)"
      },
      backgroundImage: {
        "studio-grid":
          "linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.04) 1px, transparent 1px)"
      }
    }
  },
  plugins: []
};

export default config;
