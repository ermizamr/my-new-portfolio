import type { Config } from "tailwindcss";

/**
 * Theme extended to mirror Figma design tokens.
 * Keep in sync with docs/FIGMA.md and src/app/globals.css.
 */
const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "var(--color-primary)",
        secondary: "var(--color-secondary)",
        surface: "var(--color-surface)",
        accent: "var(--color-accent)",
        "text-muted": "var(--color-text-muted)",
      },
      fontFamily: {
        heading: ["var(--font-heading)"],
        body: ["var(--font-body)"],
      },
      fontSize: {
        "figma-h1": ["var(--text-h1)", { lineHeight: "1.2" }],
        "figma-h2": ["var(--text-h2)", { lineHeight: "1.3" }],
        "figma-body": ["var(--text-body)", { lineHeight: "1.6" }],
        "figma-small": ["var(--text-small)", { lineHeight: "1.5" }],
      },
      maxWidth: {
        content: "var(--content-max-width)",
      },
      padding: {
        section: "var(--section-padding-y) var(--section-padding-x)",
      },
    },
  },
  plugins: [],
};

export default config;
