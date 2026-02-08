import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        mono: ["var(--font-space-mono)", "monospace"],
        sans: ["var(--font-space-mono)", "monospace"],
      },
      colors: {
        bg: {
          DEFAULT: "#0d0d0f",
          card: "#16161a",
          elevated: "#1c1c21",
        },
        accent: {
          cyan: "#22d3ee",
          green: "#4ade80",
          amber: "#fbbf24",
          violet: "#a78bfa",
          rose: "#fb7185",
          blue: "#60a5fa",
        },
        border: "#2a2a2e",
        muted: "#71717a",
      },
    },
  },
  plugins: [],
};
export default config;
