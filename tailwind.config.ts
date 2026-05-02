import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#070B10",
        panel: "#101820",
        panelSoft: "#151F2A",
        line: "#263544",
        mint: "#36D399",
        sky: "#38BDF8",
        gold: "#F59E0B"
      },
      boxShadow: {
        glow: "0 24px 70px rgba(56, 189, 248, 0.12)",
        card: "0 18px 50px rgba(0, 0, 0, 0.24)"
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;
