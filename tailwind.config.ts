import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        background: "#000000",
        surface: "#111111",
        divider: "#2a2a2a",
        text: {
          primary: "#ffffff",
          secondary: "#a3a3a3",
          muted: "#737373",
          light: "#d4d4d4",
          medium: "#888888",
          dark: "#404040"
        }
      },
      fontFamily: {
        heading: ["var(--font-inter)", "sans-serif"],
        body: ["var(--font-roboto)", "sans-serif"]
      },
      boxShadow: {
        glow: "0 0 20px rgba(255,255,255,0.08)",
        soft: "0 30px 80px rgba(0,0,0,0.45)"
      },
      backgroundImage: {
        grid: "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" }
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.35", transform: "scale(1)" },
          "50%": { opacity: "0.55", transform: "scale(1.06)" }
        },
        gradientShift: {
          "0%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
          "100%": { backgroundPosition: "0% 50%" }
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" }
        }
      },
      animation: {
        float: "float 8s ease-in-out infinite",
        pulseGlow: "pulseGlow 6s ease-in-out infinite",
        gradientShift: "gradientShift 12s ease infinite",
        marquee: "marquee 24s linear infinite"
      }
    }
  },
  plugins: []
};

export default config;
