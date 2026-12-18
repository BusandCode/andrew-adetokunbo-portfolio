import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1.25rem", sm: "2rem" },
      screens: { lg: "1200px", xl: "1200px" },
    },
    extend: {
      colors: {
        // Warm "sand" paper — the page background
        paper: { DEFAULT: "#F5F0E6", deep: "#ECE4D4" },
        ink: { DEFAULT: "#15120E", soft: "#5A544A", faint: "#8C8478" },
        line: { DEFAULT: "#DDD4C3", dark: "rgba(245,240,230,0.14)" },
        // Naija green — primary action colour
        primary: { DEFAULT: "#0E7A45", dark: "#0A5C34", light: "#DCEFE3" },
        // Adire indigo — Yoruba resist-dyed cloth
        adire: { DEFAULT: "#1C2752", deep: "#121A3B", light: "#3A4A8C" },
        ochre: "#D99A1E",
        clay: "#B5532E",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      borderRadius: { sm: "6px", md: "12px", lg: "20px", xl: "28px" },
      keyframes: {
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
      },
      animation: {
        marquee: "marquee 40s linear infinite",
        "spin-slow": "spin 22s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
