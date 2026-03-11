import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        critical: "#DC2626",
        warning: "#F59E0B",
        info: "#2563EB",
        success: "#16A34A"
      },
      fontSize: {
        "body-lg": ["1.125rem", "1.7rem"],
        "body-xl": ["1.25rem", "1.8rem"]
      }
    }
  },
  plugins: []
};

export default config;

