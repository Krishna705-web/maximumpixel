import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: "#EDEDF5",
        paper: "#F7F7FA",
        charcoal: "#121430",
        ink: "#121430",
        "brand-navy": "#312E7B",
        "brand-amber": "#F58C1F",
        "muted-grey": "#555873",
        stone: "#D8D9E6",
        "dark-surface": "#1B1E47",
        "dark-border": "#2D3168",
      },
      fontFamily: {
        display: ["var(--font-display)", "Manrope", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "Inter", "system-ui", "sans-serif"],
      },
      borderRadius: {
        none: "0px",
        xs: "2px",
        sm: "4px",
      },
      letterSpacing: {
        editorial: "-0.03em",
        label: "0.14em",
      },
    },
  },
  plugins: [],
};

export default config;
