import type { Config } from "tailwindcss";
const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#2f855a",
          dark: "#276749",
          light: "#38a169",
        }
      }
    },
  },
  plugins: [],
};
export default config;
