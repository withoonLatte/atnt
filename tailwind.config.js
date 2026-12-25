/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx,md}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          emerald: "#059669",
          "emerald-dark": "#047857",
          "emerald-soft": "#ecfdf5",
          teal: "#0d9488",
        },
        ink: "#0f172a",
        "ink-soft": "#334155",
        canvas: "#ffffff",
        "canvas-subtle": "#f8fafc",
        "soft-cloud": "#f1f5f9",
        mute: "#64748b",
        hairline: "#e2e8f0",
        "hairline-strong": "#cbd5e1",
        success: "#059669",
      },
      fontFamily: {
        display: ['"IBM Plex Sans Thai"', 'sans-serif'],
        sans: ['"IBM Plex Sans Thai"', 'sans-serif'],
        mono: ['"IBM Plex Sans Thai"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        modern: '0 4px 24px -6px rgba(15, 23, 42, 0.06), 0 1px 3px rgba(15, 23, 42, 0.03)',
        'modern-hover': '0 16px 40px -12px rgba(15, 23, 42, 0.12), 0 4px 12px -4px rgba(15, 23, 42, 0.05)',
        editorial: '0 24px 60px -20px rgba(15, 23, 42, 0.14)',
      },
      borderRadius: {
        sm: '12px',
        md: '16px',
        lg: '24px',
        xl: '32px',
        full: '9999px',
      },
    },
  },
  plugins: [],
};
