/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        babyblue: { DEFAULT: "#BFE3F5", deep: "#8FCDEB" },
        babypink: { DEFAULT: "#FFD1DC", deep: "#F7A8C0" },
        mint: { DEFAULT: "#BFE8CF", deep: "#5FAE80" },
        navy: "#3B4A6B",
      },
      // Font families match the Google Fonts <link> in index.html
      fontFamily: {
        heading: ['"Baloo 2"', "cursive"],
        body: ["Nunito", "sans-serif"],
        accent: ["Pacifico", "cursive"],
      },
      boxShadow: { soft: "0 12px 32px -12px rgba(143, 205, 235, 0.7)" },
    },
  },
  plugins: [],
};
