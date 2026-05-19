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
        brand: {
          primary: "#3B1F6B",
          hover:   "#6B3FA0",
          accent:  "#E8B84B",
          light:   "#F5F0FF",
          dark:    "#1A1028",
          muted:   "#9B8BB4",
        },
      },
      boxShadow: {
        card:          "0 1px 3px rgba(59,31,107,0.06), 0 1px 2px rgba(59,31,107,0.04)",
        "card-hover":  "0 4px 12px rgba(59,31,107,0.12), 0 2px 4px rgba(59,31,107,0.06)",
        dropdown:      "0 8px 24px rgba(59,31,107,0.12), 0 2px 8px rgba(59,31,107,0.06)",
      },
      backgroundImage: {
        "hero-pattern": "linear-gradient(135deg, #F5F0FF 0%, #EDE8FA 50%, #F8F5FF 100%)",
      },
    },
  },
  plugins: [],
};
export default config;
