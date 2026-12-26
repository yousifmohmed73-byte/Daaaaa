/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        crimson: "#8B0000",
        ruby: "#DC143C",
        gold: "#D4AF37",
        cream: "#F5E6C8",
        ink: "#0A0A0A",
        coal: "#1A1A1A",
        ivory: "#FAF7F2",
      },
      fontFamily: {
        cairo: ["Cairo", "sans-serif"],
      },
    },
  },
  plugins: [],
};
