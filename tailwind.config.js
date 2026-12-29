/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["DM Sans", "sans-serif"],
        display: ["Manrope", "sans-serif"],
      },
      colors: {
        ink: "#172033",
        muted: "#64748b",
        brand: "#4f46e5",
      },
      boxShadow: {
        soft: "0 18px 55px rgba(15, 23, 42, 0.08)",
      },
    },
  },
  plugins: [],
};
