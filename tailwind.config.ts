import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx,mdx}",
    "./components/**/*.{ts,tsx,mdx}",
    "./lib/**/*.{ts,tsx,mdx}",
    "./src/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Deep water, sea fog, flare. One accent.
        ink: { DEFAULT: "#06141A", soft: "#0A1E26", raised: "#12313B" },
        charcoal: "#0A1E26",
        bone: "#EDF3F3",
        paper: "#E7ECEC",
        mist: "#F3F6F6",
        orange: { DEFAULT: "#F97316", bright: "#FB8A2E", deep: "#B93F06" },
        // Legacy name: the same accent, darkened for light surfaces.
        crimson: { DEFAULT: "#B93F06", deep: "#A33605", light: "#FF8A4A" },
        body: "#33474F",
        muted: "#5E737B",
      },
      fontFamily: {
        display: ["var(--font-display)", "Arial", "sans-serif"],
        sans: ["var(--font-sans)", "Arial", "sans-serif"],
      },
      fontSize: {
        "display-xl": ["clamp(2.9rem, 6.6vw, 7.25rem)", { lineHeight: "0.97", letterSpacing: "-0.035em" }],
        "display-lg": ["clamp(2.5rem, 5.2vw, 5.25rem)", { lineHeight: "1", letterSpacing: "-0.03em" }],
        "display-md": ["clamp(2rem, 3.6vw, 3.5rem)", { lineHeight: "1.04", letterSpacing: "-0.028em" }],
        "display-sm": ["clamp(1.5rem, 2.2vw, 2.1rem)", { lineHeight: "1.12", letterSpacing: "-0.02em" }],
        caption: ["0.8125rem", { lineHeight: "1.5" }],
      },
      spacing: {
        gutter: "clamp(1.25rem, 4vw, 4.5rem)",
        section: "clamp(5rem, 10vw, 9.5rem)",
      },
      maxWidth: { shell: "96rem", prose: "44rem" },
      screens: { xs: "420px", "3xl": "1800px" },
      transitionTimingFunction: { expo: "cubic-bezier(0.16, 1, 0.3, 1)" },
    },
  },
  plugins: [],
};

export default config;
