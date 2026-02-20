/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        nude: "#F5E4D7",
        nudeDark: "#A1866F"
      },
    },
  },
  plugins: [],
};
