module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],

  darkMode: "class",

  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#21808D",
          hover: "#1D7480",
          light: "rgba(33, 128, 141, 0.1)",
        },
        secondary: {
          DEFAULT: "#5E5240",
          light: "#7A6B5A",
        },
        success: {
          DEFAULT: "#10B981",
          light: "#D1FAE5",
        },
        error: {
          DEFAULT: "#EF4444",
          light: "#FEE2E2",
        },
        warning: {
          DEFAULT: "#F59E0B",
          light: "#FEF3C7",
        },
      },

      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
      },
    },
  },

  plugins: [],
};
