import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        background: "#09090b",
        surface: "#18181b",
        card: "#111113",
        border: "#27272a",
        "text-primary": "#fafafa",
        "text-secondary": "#a1a1aa",
        "text-muted": "#52525b",
        accent: "#f97316",
        "accent-hover": "#ea580c",
        success: "#22c55e",
        error: "#ef4444",
        warning: "#eab308",
      },
      borderRadius: {
        xl: "14px",
        lg: "10px",
        md: "8px",
      },
      fontFamily: {
        sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "monospace"],
      },
      keyframes: {
        "ken-burns": {
          "0%": { transform: "scale(1) translate(0, 0)" },
          "50%": { transform: "scale(1.08) translate(-1%, -1%)" },
          "100%": { transform: "scale(1) translate(0, 0)" },
        },
        "float-particle": {
          "0%": { transform: "translateY(100%) translateX(0)", opacity: "0" },
          "20%": { opacity: "0.6" },
          "80%": { opacity: "0.3" },
          "100%": { transform: "translateY(-100%) translateX(20px)", opacity: "0" },
        },
        "pulse-orange": {
          "0%, 100%": { borderColor: "rgba(249, 115, 22, 0.6)" },
          "50%": { borderColor: "rgba(249, 115, 22, 1)" },
        },
        shimmer: {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(100%)" },
        },
        "slide-up": {
          "0%": { transform: "translateY(10px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "marquee": {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "ken-burns": "ken-burns 8s ease-in-out infinite",
        "float-particle": "float-particle 4s ease-in-out infinite",
        "pulse-orange": "pulse-orange 2s ease-in-out infinite",
        shimmer: "shimmer 2s infinite",
        "slide-up": "slide-up 0.5s ease-out",
        "fade-in": "fade-in 0.6s ease-out",
        "marquee": "marquee 30s linear infinite",
      },
    },
  },
  plugins: [],
};
export default config;
