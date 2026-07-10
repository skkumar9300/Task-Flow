/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{html,js}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f2f1ff",
          100: "#e6e4ff",
          200: "#c9c5ff",
          300: "#a29aff",
          400: "#7a6cf5",
          500: "#5b4ee8",
          600: "#4a3dd1",
          700: "#3c31a8",
          800: "#2d2580",
          900: "#1f1a5c",
        },
        amber: {
          50: "#fff8ec",
          100: "#ffedc7",
          400: "#f7b23a",
          500: "#f0982a",
        },
        ink: "#17152b",
        surface: "#f6f5fb",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 16px 36px -14px rgba(31, 26, 92, 0.24)",
        soft: "0 2px 10px rgba(23, 20, 50, 0.06)",
        glow: "0 10px 28px -8px rgba(91, 78, 232, 0.45)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
    },
  },
  plugins: [],
};
