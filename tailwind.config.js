/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    container: {
      padding: "3rem",
    },
    colors: {
      white: {
        DEFAULT: "#ffffff",
        100: "#e2e8f0",
        200: "#64748b",
      },
      black: {
        DEFAULT: "#000000",
        100: "#0b1120",
        200: "#111827",
        300: "#334155",
        400: "#1e293b",
      },
      slate: {
        DEFAULT: "rgba(0, 0, 0, 0.7)",
        100: "rgba(0, 0, 0, 0.95)",
        200: "rgba(250, 250, 250, 0.15)",
        300: "rgba(255, 255, 255, 0.5)",
        400: "rgba(250, 250, 250, 0.12)",
        500: "rgba(250, 250, 250, 0.8)",
        600: "rgba(250, 250, 250, 0.2)",
      },
      gray: {
        100: "#e2e8f0",
        200: "#94a3b8",
        800: "#64748b",
        900: "#1a2335",
      },
      blue: {
        DEFAULT: "#111418",
        100: "#0077B5",
        200: "#80bdff",
        300: "#00ACEE",
        400: "#3F729B",
        500: "#6567A5",
        600: "#3B5998",
      },
      green: {
        DEFAULT: "#3b82f6",
        100: "#2563eb",
      },
      red: {
        DEFAULT: "rgba(220, 53, 69, 1)",
        100: "#DD4B39",
      },
      yellow: "rgba(255, 139, 7, 1)",
    },
    borderWidth: {
      DEFAULT: "1px",
      0: "0",
      2: "2px",
      3: "3px",
    },
    extend: {
      fontSize: {
        "2.5xl": [
          "1.75rem",
          {
            lineHeight: "2.125rem",
          },
        ],
      },
      lineHeight: {
        "extra-loose": "3.5rem",
      },
      spacing: {
        18: "4.5rem",
      },
      maxHeight: {
        hvh: "65vh",
      },
      blur: {
        xs: "2px",
      },
      screens: {
        xs: "425px",
      },
    },
  },
  plugins: [],
};
