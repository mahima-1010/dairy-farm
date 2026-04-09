/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#d1fae5",
        secondary: "#ecfdf5",
        accent: "#dbeafe",
        dark: "#065f46",
      },
    },
  },
  plugins: [],
}
