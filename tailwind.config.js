/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Outfit", "sans-serif"],
      },
      colors: {
        background: "#020617", // Very dark midnight
        card: "rgba(255, 255, 255, 0.03)", // Ultra subtle glass
        panel: "rgba(15, 23, 42, 0.4)",
        mint: "#10b981", // Emerald/Mint
        cyber: "#0ea5e9", // Cyber Blue
        amber: "#F59E0B",
        line: "rgba(255, 255, 255, 0.08)",
        ink: "#0f172a",
      },
      boxShadow: {
        glow: "0 0 40px -10px rgba(48, 227, 179, 0.15)",
      },
      keyframes: {
        laserScan: {
          "0%, 100%": { top: "5%", opacity: "0.5" },
          "50%": { top: "95%", opacity: "1" },
        },
        blob: {
          "0%": { transform: "translate(0px, 0px) scale(1)" },
          "33%": { transform: "translate(30px, -50px) scale(1.1)" },
          "66%": { transform: "translate(-20px, 20px) scale(0.9)" },
          "100%": { transform: "translate(0px, 0px) scale(1)" },
        }
      },
      animation: {
        laser: "laserScan 3s ease-in-out infinite",
        blob: "blob 15s infinite alternate",
      },
    },
  },
  plugins: [],
};
