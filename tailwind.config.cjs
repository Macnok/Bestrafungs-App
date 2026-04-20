/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#17211d",
        mist: "#f7f8f5",
        line: "#d9e2dc",
        calm: {
          50: "#effaf6",
          100: "#dff4ef",
          600: "#0f766e",
          700: "#0b5f59"
        },
        signal: {
          amber: "#b45d2a",
          coral: "#d06b3f"
        }
      },
      boxShadow: {
        soft: "0 12px 34px rgba(23, 33, 29, 0.08)",
        lift: "0 16px 48px rgba(23, 33, 29, 0.14)"
      },
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif"
        ]
      }
    }
  },
  plugins: []
};
