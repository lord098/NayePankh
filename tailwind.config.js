/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#2D2D2D",
        paper: "#FBF7F0",
        indigo: {
          DEFAULT: "#1B2A4A",
          light: "#2C4270",
          dark: "#101A30",
        },
        marigold: {
          DEFAULT: "#F2A53C",
          light: "#FBC97A",
          dark: "#D4831C",
        },
        sage: {
          DEFAULT: "#7BA88A",
          light: "#A8CBB4",
          dark: "#5A8A6C",
        },
      },
      fontFamily: {
        display: ["Fraunces", "serif"],
        body: ["Inter", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
    },
  },
  plugins: [],
};
