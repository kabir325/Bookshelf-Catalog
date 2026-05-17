/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1rem",
        lg: "2rem",
      },
    },
    extend: {
      colors: {
        paper: "#EDE9E6",
        sand: "#C9996B",
        ink: "#5C4F4A",
        sage: "#5C766D",
      },
      fontFamily: {
        display: ['"Fraunces"', "ui-serif", "Georgia", "serif"],
        body: ['"Instrument Sans"', "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        lift: "0 18px 48px rgba(92, 79, 74, 0.16)",
        card: "0 10px 28px rgba(92, 79, 74, 0.14)",
        ring: "0 0 0 4px rgba(201, 153, 107, 0.28)",
      },
      borderRadius: {
        xl: "1.125rem",
      },
    },
  },
  plugins: [],
};
