import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cabanta: {
          gold: {
            DEFAULT: "#AF944F",
            light: "#D4BC7C",
            dark: "#8A733E",
          },
          black: {
            DEFAULT: "#050505",
            rich: "#0A0A0A",
            surface: "#111111",
          },
        },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "serif"],
        sans: ["var(--font-sans)", "sans-serif"],
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(135deg, #AF944F 0%, #D4BC7C 50%, #8A733E 100%)",
        "dark-gradient": "radial-gradient(circle at center, #111111 0%, #050505 100%)",
      },
    },
  },
  plugins: [],
};
export default config;
