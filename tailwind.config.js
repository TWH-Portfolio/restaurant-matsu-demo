/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#faf8f5",
        surface: "#ffffff",
        "surface-raised": "#f2efe9",
        ink: "#1a1a1a",
        muted: "#6b6560",
        terracotta: "#c23a22",
        "terracotta-hover": "#a83020",
        "terracotta-subtle": "rgba(194, 58, 34, 0.08)",
      },
      fontFamily: {
        heading: ["Libre Baskerville", "Georgia", "serif"],
        body: ["Source Sans 3", "Helvetica Neue", "sans-serif"],
        accent: ["Instrument Serif", "Georgia", "serif"],
      },
      fontSize: {
        hero: "clamp(3rem, 1.5rem + 6vw, 6rem)",
        h2: "clamp(2rem, 1.2rem + 3vw, 3.5rem)",
        h3: "clamp(1.3rem, 1rem + 1.2vw, 2rem)",
      },
      letterSpacing: {
        editorial: "-0.03em",
        wide: "0.1em",
      },
      lineHeight: {
        tight: "0.95",
        reading: "1.75",
      },
    },
  },
  plugins: [],
};
