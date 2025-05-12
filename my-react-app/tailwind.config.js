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
  plugins: [],
};
