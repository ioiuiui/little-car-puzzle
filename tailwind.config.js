/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        skyJoy: "#7DD3FC",
        sunPop: "#FBBF24",
        grassFun: "#86EFAC",
        coralPlay: "#FB7185",
        navyText: "#1E3A8A"
      },
      borderRadius: {
        kid: "1.25rem"
      },
      boxShadow: {
        toy: "0 10px 0 rgba(30, 58, 138, 0.18)"
      },
      fontFamily: {
        display: ["'Baloo 2'", "'Noto Sans TC'", "sans-serif"]
      }
    }
  },
  plugins: []
};
