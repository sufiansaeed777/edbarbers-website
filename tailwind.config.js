/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],

  theme: {
    extend: {
      /* ---------- BRAND COLOURS ---------- */
      colors: {
        brand: {
          50:  "#f7fafa",
          100: "#eef4f6",
          200: "#c9d7dd",
          300: "#a4bbc4",
          400: "#5b8393",
          500: "#123b4d",   // deep navy for backgrounds
          600: "#0f3140",
          700: "#0b2532",
          800: "#071a24",
          900: "#040f16"
        },
        accent: "#d7263d"   // crimson highlight
      },

      /* ---------- TYPOGRAPHY ---------- */
      fontFamily: {
        sans: ["Poppins", "ui-sans-serif", "system-ui"]
      },

     
    }
  },

  plugins: []
};
