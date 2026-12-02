import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#190041",
          deep: "#11002B",
          mid: "#15002E",
          swipe: "#160439",
          soft: "#2E1A5E",
        },
        violet: {
          DEFAULT: "#632DBA",
          bright: "#7C3AED",
          dark: "#4E2391",
          soft: "#F3EDFF",
          pale: "#FAF7FF",
          line: "#E9E2F7",
        },
        gold: {
          DEFAULT: "#FFC300",
          bright: "#FFCD00",
          soft: "#FFF7D6",
        },
        pink: {
          DEFAULT: "#F43F5E",
        },
        paper: "#FFFFFF",
        mist: "#F3EDFF",
        body: "#2E2150",
        muted: "#6E6488",
        line: "#E9E2F7",
      },
      fontFamily: {
        display: ["Poppins", "sans-serif"],
        body: ["Inter", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(25,0,65,0.06), 0 10px 30px rgba(25,0,65,0.08)",
        lift: "0 2px 6px rgba(25,0,65,0.06), 0 20px 48px rgba(25,0,65,0.14)",
        pill: "0 8px 24px rgba(25,0,65,0.18)",
      },
      borderRadius: {
        card: "20px",
        panel: "28px",
      },
    },
  },
  plugins: [],
};

export default config;
