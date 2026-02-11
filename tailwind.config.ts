import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  safelist: [
    "border-border",
    "bg-surface",
    "bg-surface-hover",
    "text-foreground",
    "text-muted",
    "bg-accent",
    "bg-accent/50",
    "bg-accent/70",
    "bg-accent/80",
    "bg-amber-500",
    "bg-green-500",
    "bg-blue-500/30",
    "border-blue-500",
    "bg-amber-500/30",
    "border-amber-500",
    "bg-green-500/30",
    "border-green-500",
    "bg-green-500/20",
    "border-green-500/50",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["system-ui", "sans-serif"],
      },
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        surface: "var(--surface)",
        "surface-hover": "var(--surface-hover)",
        border: "var(--border)",
        muted: "var(--muted)",
        accent: "var(--accent)",
      },
    },
  },
  plugins: [],
};
export default config;
