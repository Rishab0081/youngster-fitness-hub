import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/data/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ember: {
          50: "#fff1f1",
          100: "#ffdfdf",
          300: "#ff8f8f",
          500: "#ff2424",
          600: "#e40f16",
          700: "#bd0b10",
          900: "#5d0608"
        },
        iron: {
          50: "#f8fafc",
          100: "#eef2f6",
          300: "#9da8b6",
          500: "#56616f",
          700: "#242a33",
          900: "#0a0d12",
          950: "#050608"
        },
        gold: {
          300: "#f8d98c",
          500: "#c89b3c"
        }
      },
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif"
        ],
        display: [
          "Arial Black",
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "sans-serif"
        ]
      },
      boxShadow: {
        glow: "0 0 50px rgba(228, 15, 22, 0.35)",
        "soft-red": "0 24px 80px rgba(228, 15, 22, 0.22)",
        glass: "0 20px 70px rgba(0, 0, 0, 0.35)"
      },
      backgroundImage: {
        "radial-red": "radial-gradient(circle at center, rgba(228, 15, 22, 0.34), transparent 60%)",
        "carbon-grid": "linear-gradient(rgba(255,255,255,0.055) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.055) 1px, transparent 1px)"
      },
      animation: {
        "pulse-glow": "pulseGlow 3.2s ease-in-out infinite",
        "float-slow": "floatSlow 8s ease-in-out infinite"
      },
      keyframes: {
        pulseGlow: {
          "0%, 100%": { opacity: "0.45", transform: "scale(1)" },
          "50%": { opacity: "0.9", transform: "scale(1.08)" }
        },
        floatSlow: {
          "0%, 100%": { transform: "translate3d(0, 0, 0)" },
          "50%": { transform: "translate3d(0, -18px, 0)" }
        }
      }
    }
  },
  plugins: []
};

export default config;
