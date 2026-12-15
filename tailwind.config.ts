import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1.25rem", sm: "1.5rem", lg: "2rem" },
      screens: { "2xl": "1240px" },
    },
    extend: {
      fontFamily: {
        heading: ['"Space Grotesk"', "system-ui", "sans-serif"],
        body: ['"DM Sans"', "system-ui", "sans-serif"],
      },
      colors: {
        ink: "#0b1220",
        navy: { DEFAULT: "#0b1220", 800: "#111a2e", 700: "#18233b" },
        brand: { DEFAULT: "#2563eb", dark: "#1d4ed8", light: "#e8f0fe", glow: "#4f9bff" },
        mist: "#f4f6fa",
        line: "#e3e7ef",
        muted: "#5b6577",
      },
      maxWidth: { prose: "68ch" },
    },
  },
  plugins: [],
} satisfies Config;
