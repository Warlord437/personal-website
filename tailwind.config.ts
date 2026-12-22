import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ground: "#EEF1F4",
        ink: "#18202E",
        body: "#4A5466",
        quiet: "#5B6576",
        soft: "#3F4858",
        line: "#D3D9E2",
        hairline: "#E3E7EE",
        panel: "#0E1116",
        footer: "#C3CAD6",
        cobalt: { DEFAULT: "#2F45C8", dark: "#1E2F96", tint: "#E4E8FA", ink: "#24369F" },
        added: { bg: "#D7EFE2", ink: "#17583E", mark: "#1F7A55" },
        removed: { bg: "#F6DEDB", ink: "#8A2F2B", mark: "#A33B36" },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      maxWidth: { page: "70rem" },
      keyframes: {
        "diff-in": { from: { opacity: "0", transform: "translateX(-10px)" } },
      },
      animation: {
        "diff-in": "diff-in 0.5s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;
