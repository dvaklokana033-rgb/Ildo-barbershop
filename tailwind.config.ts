import type { Config } from "tailwindcss";

export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        barber: {
          red: "#c41e3a",
          blue: "#0d2137",
          white: "#f5f5f5",
        },
      },
      animation: {
        "pole-spin": "poleSpin 3s linear infinite",
      },
      keyframes: {
        poleSpin: {
          "0%": { transform: "translateY(0)" },
          "100%": { transform: "translateY(-50%)" },
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
