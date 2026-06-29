import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      boxShadow: {
        glow: "0 24px 80px rgba(79, 70, 229, 0.22)",
        soft: "0 18px 60px rgba(15, 23, 42, 0.10)",
      },
      backgroundImage: {
        "mesh-light":
          "radial-gradient(circle at top left, rgba(99, 102, 241, 0.24), transparent 32%), radial-gradient(circle at 82% 18%, rgba(14, 165, 233, 0.20), transparent 26%), radial-gradient(circle at 48% 70%, rgba(16, 185, 129, 0.14), transparent 28%)",
      },
    },
  },
  plugins: [],
};

export default config;
