/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class", // Enables dark mode with "class" strategy
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "var(--primary-color)", // Dynamic theme colors
        secondary: "var(--secondary-color)",
      },
      fontFamily: {
        oldenglish: ['"UnifrakturCook"', 'cursive'],
        dancing: ['"Dancing Script"', 'cursive'],
      },
    },
  },
  plugins: [
    function ({ addUtilities }) {
      addUtilities({
        '.text-stroke': {
          '-webkit-text-stroke': '1px black',
          'color': 'white', // optional, sets fill
        },
        '.text-stroke-2': {
          '-webkit-text-stroke': '2px black',
          'color': 'white',
        },
        '.text-stroke-orange': {
          '-webkit-text-stroke': '1px orange',
          'color': 'white',
        },
      });
    },
  ],
};
