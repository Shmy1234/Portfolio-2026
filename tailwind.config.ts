import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: { "2xl": "1320px" },
    },
    extend: {
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        paper: "hsl(var(--paper))",
        ink: {
          DEFAULT: "hsl(var(--ink))",
          line: "hsl(var(--line))",
        },
        dim: {
          DEFAULT: "hsl(var(--dim-1))",
          soft: "hsl(var(--dim-2))",
        },
        surface: "hsl(var(--surface))",
        border: "hsl(var(--line))",
      },
      fontSize: {
        // Display scale, tuned for the editorial serif.
        "display-sm": ["clamp(2.5rem, 6vw, 4rem)", { lineHeight: "0.95" }],
        "display-md": ["clamp(3.25rem, 9vw, 7rem)", { lineHeight: "0.92" }],
        "display-lg": ["clamp(4rem, 13vw, 11rem)", { lineHeight: "0.88" }],
      },
      borderRadius: { lg: "0px", md: "0px", sm: "0px" },
    },
  },
  plugins: [],
} satisfies Config;
