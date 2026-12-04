import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        emerald: {
          50: "rgb(var(--p-50) / <alpha-value>)",
          100: "rgb(var(--p-100) / <alpha-value>)",
          200: "rgb(var(--p-200) / <alpha-value>)",
          300: "rgb(var(--p-300) / <alpha-value>)",
          400: "rgb(var(--p-400) / <alpha-value>)",
          500: "rgb(var(--p-500) / <alpha-value>)",
          600: "rgb(var(--p-600) / <alpha-value>)",
          700: "rgb(var(--p-700) / <alpha-value>)",
          800: "rgb(var(--p-800) / <alpha-value>)",
          900: "rgb(var(--p-900) / <alpha-value>)",
          950: "rgb(var(--p-950) / <alpha-value>)",
        },
        green: {
          400: "rgb(var(--p-400) / <alpha-value>)",
          500: "rgb(var(--p-500) / <alpha-value>)",
          900: "rgb(var(--p-900) / <alpha-value>)",
          950: "rgb(var(--p-950) / <alpha-value>)",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Space Grotesk", "sans-serif"],
        mono: ["var(--font-mono)", "Space Mono", "monospace"],
        sans: ["var(--font-body)", "Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
