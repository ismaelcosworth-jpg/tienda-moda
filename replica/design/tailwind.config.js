// silvilu · mapeo de tokens a Tailwind (referencia).
// El proyecto es estático sin Tailwind todavía; usa tokens.css directamente.
// Si adoptas Tailwind, copia este contenido en tailwind.config.js.

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./**/*.{html,js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "var(--color-bg)",
        surface: {
          DEFAULT: "var(--color-surface)",
          muted: "var(--color-surface-muted)",
        },
        border: {
          DEFAULT: "var(--color-border)",
          input: "var(--color-border-input)",
        },
        text: {
          DEFAULT: "var(--color-text)",
          muted: "var(--color-text-muted)",
        },
        accent: {
          DEFAULT: "var(--color-accent)",
          soft: "var(--color-accent-soft)",
        },
        "on-accent": "var(--color-on-accent)",
        danger: "var(--color-danger)",
        success: "var(--color-success)",
      },
      fontFamily: {
        sans: "var(--font-sans)",
        display: "var(--font-display)",
        mono: "var(--font-mono)",
      },
      fontSize: {
        xs: ["var(--text-xs)", { lineHeight: "var(--text-xs-line)" }],
        sm: ["var(--text-sm)", { lineHeight: "var(--text-sm-line)" }],
        base: ["var(--text-base)", { lineHeight: "var(--text-base-line)" }],
        lg: ["var(--text-lg)", { lineHeight: "var(--text-lg-line)" }],
        xl: ["var(--text-xl)", { lineHeight: "var(--text-xl-line)" }],
        display: ["var(--text-display)", { lineHeight: "var(--text-display-line)" }],
      },
      spacing: {
        1: "var(--space-1)",
        2: "var(--space-2)",
        3: "var(--space-3)",
        4: "var(--space-4)",
        5: "var(--space-5)",
        6: "var(--space-6)",
        7: "var(--space-7)",
        8: "var(--space-8)",
        9: "var(--space-9)",
      },
      borderRadius: {
        sm: "var(--radius-sm)",
        md: "var(--radius-md)",
        lg: "var(--radius-lg)",
        pill: "var(--radius-pill)",
      },
      boxShadow: {
        card: "var(--shadow-card)",
        pop: "var(--shadow-pop)",
      },
      transitionDuration: {
        fast: "var(--motion-fast)",
        base: "var(--motion-base)",
      },
      transitionTimingFunction: {
        ease: "var(--motion-ease)",
      },
      maxWidth: {
        content: "var(--layout-max)",
      },
      screens: {
        mobile: "640px",
        tablet: "921px",
      },
    },
  },
  plugins: [],
};
