import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Herbal wellness palette blended with the NCM brand (blue + gold).
        herb: {
          50: "#f1f7f1",
          100: "#dcecdd",
          200: "#bcd9be",
          300: "#90bf94",
          400: "#5e9e65",
          500: "#3d8246",
          600: "#2e6837",
          700: "#26532e",
          800: "#214328",
          900: "#1c3722",
          950: "#112416",
        },
        gold: {
          400: "#f0b542",
          500: "#e8a317",
          600: "#c9870c",
        },
        brand: {
          blue: "#1c5daa",
          gold: "#e8a317",
        },
        // Extra accents used for variety / transparency effects.
        herbal: {
          mint: "#4fd1a5",
          teal: "#159a8c",
          leaf: "#7bc043",
        },
        cream: "#f8f6ef",
        sand: "#efe9da",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 4px 20px -6px rgba(33, 67, 40, 0.18)",
        glow: "0 10px 40px -10px rgba(46, 104, 55, 0.45)",
        gold: "0 10px 30px -8px rgba(232, 163, 23, 0.5)",
      },
      backgroundImage: {
        "mesh-herb":
          "radial-gradient(at 12% 18%, rgba(79,209,165,0.22) 0px, transparent 50%), radial-gradient(at 85% 12%, rgba(232,163,23,0.18) 0px, transparent 50%), radial-gradient(at 78% 88%, rgba(28,93,170,0.16) 0px, transparent 50%), radial-gradient(at 20% 92%, rgba(123,192,67,0.18) 0px, transparent 45%)",
        "gradient-herb": "linear-gradient(120deg, #2e6837 0%, #159a8c 55%, #3d8246 100%)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        "gradient-pan": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
        "pulse-glow": {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(79,209,165,0.5)" },
          "50%": { boxShadow: "0 0 0 12px rgba(79,209,165,0)" },
        },
        "blob": {
          "0%, 100%": { borderRadius: "42% 58% 63% 37% / 41% 44% 56% 59%" },
          "50%": { borderRadius: "58% 42% 38% 62% / 56% 39% 61% 44%" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.22,1,0.36,1) both",
        "fade-in": "fade-in 0.8s ease both",
        float: "float 6s ease-in-out infinite",
        "gradient-pan": "gradient-pan 8s ease infinite",
        shimmer: "shimmer 2.2s infinite",
        "pulse-glow": "pulse-glow 2.8s ease-in-out infinite",
        blob: "blob 12s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
