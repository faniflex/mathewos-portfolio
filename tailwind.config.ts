import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      /* TODO: Replace placeholder token values in app/globals.css with final brand palette & type */
      colors: {
        bg: "var(--bg)",
        fg: "var(--fg)",
        accent: "var(--accent)",
        muted: "var(--muted)",
        surface: "var(--surface)",
        border: "var(--border)",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        sans: ["var(--font-sans)", "sans-serif"],
      },
      fontSize: {
        /* Giant name treatment: clamp(4rem, 16vw, 16rem), line-height ~0.85 */
        "giant-name": [
          "clamp(4rem, 16vw, 16rem)",
          {
            lineHeight: "0.85",
            letterSpacing: "-0.03em",
          },
        ],
        /* Section headings: 2–3rem */
        "section-heading": [
          "clamp(2rem, 3.5vw, 3rem)",
          {
            lineHeight: "1.1",
            letterSpacing: "-0.02em",
          },
        ],
        /* Body: 1rem / 1.65 */
        body: [
          "1rem",
          {
            lineHeight: "1.65",
          },
        ],
      },
      maxWidth: {
        container: "1400px",
      },
      spacing: {
        /* 8px base unit; section rhythm 3–5rem mobile, 6–10rem desktop */
        "section-sm": "4rem",
        "section-lg": "8rem",
      },
      transitionTimingFunction: {
        gallery: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
