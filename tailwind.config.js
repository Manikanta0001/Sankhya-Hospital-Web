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
          '-webkit-text-stroke': '',
          'color': 'white', // optional, sets fill
        },
        '.text-stroke-2': {
          '-webkit-text-stroke': '2px black',
          'color': 'white',
        },
        '.text-stroke-4': {
  '-webkit-text-stroke': '1px white',
  'color': '#C2410C', // Tailwind's orange-800
},
'.text-stroke-5': {
  '-webkit-text-stroke': '1px white',
  'color': '#15803D', // Tailwind's green-700
},
        '.text-stroke-orange': {
          '-webkit-text-stroke': '1px orange',
          'color': 'white',
        },
      });
    },
  ],
};
