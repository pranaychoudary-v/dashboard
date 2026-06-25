/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  safelist: [
    {
      pattern: /(bg|text)-(emerald|purple|orange|blue|red)-(50|100|600)/
    }
  ],
  theme: {
    extend: {
      colors: {
        navy: "#070b45",
        royal: "#5726f5",
        ink: "#12153d"
      },
      boxShadow: {
        soft: "0 14px 35px rgba(20, 18, 70, 0.1)"
      }
    }
  },
  plugins: []
};
