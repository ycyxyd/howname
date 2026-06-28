import type { Config } from "tailwindcss";

export default {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        vermilion: {
          50:  "#fff0f0",
          100: "#ffd6d6",
          200: "#ffadad",
          300: "#ff7575",
          400: "#e53030",
          500: "#c8102e",
          600: "#a80d26",
          700: "#8a0a1e",
          800: "#6b0717",
          900: "#4d050f",
        },
        gold: {
          50:  "#fffbeb",
          100: "#fef3c7",
          200: "#fde68a",
          300: "#f5c842",
          400: "#d4af37",
          500: "#b8960c",
          600: "#957a09",
          700: "#7a6308",
          800: "#5e4d06",
          900: "#3d3204",
        },
        ink: {
          50:  "#f4f4f4",
          100: "#e0e0e0",
          200: "#c0c0c0",
          300: "#909090",
          400: "#606060",
          500: "#3a3a3a",
          600: "#2a2a2a",
          700: "#1e1e1e",
          800: "#141414",
          900: "#0a0a0a",
        },
        rice: {
          50:  "#fefcf8",
          100: "#fdf8f0",
          200: "#faf0e0",
          300: "#f5e6cc",
          400: "#edd9b3",
          500: "#e0c89a",
        },
      },
      fontFamily: {
        serif: ['"Noto Serif SC"', '"Source Han Serif SC"', '"SimSun"', 'serif'],
        sans:  ['"PingFang SC"', '"Hiragino Sans GB"', '"Microsoft YaHei"', 'sans-serif'],
        mono:  ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        "rice-paper": "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='400' height='400' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E\")",
      },
      animation: {
        "ink-flow":  "inkFlow 1.5s ease-out forwards",
        "gold-shimmer": "goldShimmer 3s ease-in-out infinite",
        "float":     "float 6s ease-in-out infinite",
        "spin-slow": "spin 20s linear infinite",
        "fade-up":   "fadeUp 0.6s ease-out forwards",
        "pulse-gold":"pulseGold 2s ease-in-out infinite",
      },
      keyframes: {
        inkFlow: {
          "0%":   { clipPath: "inset(0 100% 0 0)" },
          "100%": { clipPath: "inset(0 0% 0 0)" },
        },
        goldShimmer: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%":      { backgroundPosition: "100% 50%" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%":      { transform: "translateY(-12px)" },
        },
        fadeUp: {
          "0%":   { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        pulseGold: {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(212,175,55,0.4)" },
          "50%":      { boxShadow: "0 0 0 12px rgba(212,175,55,0)" },
        },
      },
      boxShadow: {
        "gold-sm":  "0 1px 4px rgba(212,175,55,0.3)",
        "gold-md":  "0 4px 16px rgba(212,175,55,0.25), 0 1px 4px rgba(212,175,55,0.4)",
        "gold-lg":  "0 8px 32px rgba(212,175,55,0.3), 0 2px 8px rgba(212,175,55,0.5)",
        "vermilion":"0 4px 24px rgba(200,16,46,0.3)",
        "card":     "0 2px 12px rgba(0,0,0,0.08), 0 1px 3px rgba(0,0,0,0.12)",
        "card-hover":"0 8px 32px rgba(0,0,0,0.12), 0 2px 8px rgba(0,0,0,0.16)",
      },
    },
  },
  plugins: [],
} satisfies Config;
