import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./index.html",
    "./src/**/*.{ts,tsx,js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        // custom colors if you want
        primary: "#4f46e5",
        secondary: "#f43f5e",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui"],
        serif: ["Merriweather", "serif"],
        indie: ["Indie Flower", "cursive"],
      },
    },
  },
  plugins: [],
};

export default config;
