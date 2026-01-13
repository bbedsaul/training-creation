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
        // Primary colors
        navy: {
          800: "#1e293b",
          900: "#0f172a",
        },
        primary: {
          DEFAULT: "#2563eb",
          hover: "#60a5fa",
        },
        // Accent colors (AI features)
        accent: {
          DEFAULT: "#f97316",
          hover: "#fb923c",
        },
        // Status colors
        status: {
          draft: "#6b7280",
          review: "#f59e0b",
          approved: "#10b981",
          published: "#2563eb",
          archived: "#9ca3af",
        },
        // Neutral colors
        neutral: {
          50: "#fafafa",
          100: "#f5f5f5",
          200: "#e5e5e5",
          400: "#a3a3a3",
          700: "#404040",
          950: "#0a0a0b",
        },
        // Semantic colors
        background: "var(--background)",
        foreground: "var(--foreground)",
      },
      fontFamily: {
        sans: [
          "DM Sans",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
        mono: ["JetBrains Mono", "Menlo", "Monaco", "monospace"],
      },
      fontSize: {
        // Type scale from design spec
        h1: ["24px", { lineHeight: "1.2", fontWeight: "700" }],
        h2: ["20px", { lineHeight: "1.3", fontWeight: "700" }],
        h3: ["16px", { lineHeight: "1.4", fontWeight: "700" }],
        body: ["14px", { lineHeight: "1.5", fontWeight: "400" }],
        small: ["12px", { lineHeight: "1.4", fontWeight: "400" }],
        caption: ["11px", { lineHeight: "1.3", fontWeight: "500" }],
      },
      spacing: {
        // Additional spacing values (base 4px)
        xs: "4px",
        sm: "8px",
        md: "12px",
        lg: "16px",
        xl: "24px",
        "2xl": "32px",
      },
      borderRadius: {
        sm: "6px",
        md: "12px",
        lg: "16px",
        xl: "20px",
        full: "9999px",
      },
      boxShadow: {
        subtle: "0 2px 8px rgba(0, 0, 0, 0.04)",
        card: "0 4px 12px rgba(0, 0, 0, 0.08)",
        elevated: "0 8px 24px rgba(0, 0, 0, 0.12)",
        "primary-button": "0 4px 14px rgba(37, 99, 235, 0.35)",
        "accent-button": "0 4px 14px rgba(249, 115, 22, 0.35)",
      },
    },
  },
  plugins: [],
};
export default config;
