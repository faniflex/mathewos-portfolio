import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      /* TODO: Confirm final pigment accent sampled from Mathewos's paintings */
      colors: {
        bg: "var(--bg)",
        "bg-dark": "var(--bg-dark)",
        fg: "var(--fg)",
        "fg-light": "var(--fg-light)",
        accent: "var(--accent)",
        muted: "var(--muted)",
        "muted-dark": "var(--muted-dark)",
        surface: "var(--surface)",
        "surface-dark": "var(--surface-dark)",
        border: "var(--line)",
        "border-dark": "var(--line-dark)",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        sans: ["var(--font-sans)", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
      },
      fontSize: {
        "giant-name": [
          "clamp(4rem, 16vw, 16rem)",
          {
            lineHeight: "0.84",
            letterSpacing: "-0.02em",
          },
        ],
        "section-heading": [
          "clamp(2.25rem, 4.2vw, 3.75rem)",
          {
            lineHeight: "0.9",
            letterSpacing: "-0.02em",
          },
        ],
        body: [
          "1rem",
          {
            lineHeight: "1.7",
          },
        ],
      },
      maxWidth: {
        container: "1400px",
      },
      spacing: {
        "section-rhythm": "clamp(6rem, 14vw, 14rem)",
      },
      transitionTimingFunction: {
        gallery: "cubic-bezier(0.22, 1, 0.36, 1)",
        expo: "cubic-bezier(0.16, 1, 0.3, 1)",
        curtain: "cubic-bezier(0.65, 0, 0.35, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
