/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      screens: {
        xsm: "430px",
      },
      colors: {
        "app-background": "#231969",
        "text-primary": "#FFFFFF",
      },
      backgroundImage: {
        "emphasize-gradient": "linear-gradient(to right, #F37A0E, #FF543E)",
        "emphasize-gradient-hover":
          "linear-gradient(to right, #FFC38E, #FFA69A)",
      },
    },
  },
  plugins: [],
};
