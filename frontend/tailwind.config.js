/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#070A12",
        panel: "rgba(16, 24, 39, 0.72)",
        line: "rgba(255, 255, 255, 0.12)",
        mint: "#30E3B3",
        amber: "#F9C74F",
        coral: "#FF6B6B",
      },
      boxShadow: {
        glow: "0 24px 80px rgba(48, 227, 179, 0.14)",
      },
      animation: {
        float: "float 8s ease-in-out infinite",
        fadeIn: "fadeIn 420ms ease-out",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        fadeIn: {
          from: { opacity: 0, transform: "translateY(10px)" },
          to: { opacity: 1, transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
