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
          blue: "#1d4ed8",         // Royal Blue (Logo 'A' & Circuit)
          "blue-light": "#3b82f6",
          "blue-dark": "#1e40af",
          "blue-deep": "#0f172a",
          green: "#059669",        // Emerald Green (Logo 'T' & Swoosh)
          "green-light": "#10b981",
          "green-accent": "#00d287",
          cyan: "#06b6d4",         // Circuit Glow Cyan
          "cyan-light": "#22d3ee",
          purple: "#7c3aed",       // Particle Accent Purple
          "purple-light": "#a855f7",
        },
        ink: "#0f172a",
        canvas: "#ffffff",
        "canvas-subtle": "#f8fafc",
        "soft-cloud": "#f1f5f9",
        charcoal: "#334155",
        mute: "#64748b",
        hairline: "#cbd5e1",
        "hairline-soft": "#e2e8f0",
        sale: "#ef4444",
        success: "#10b981",
      },
      fontFamily: {
        display: ['Kanit', 'sans-serif'],
        sans: ['Kanit', 'sans-serif'],
      },
      borderRadius: {
        none: '0px',
        sm: '12px',
        md: '20px',
        lg: '30px',
        full: '9999px',
      },
      backgroundImage: {
        'gradient-logo': 'linear-gradient(135deg, #1d4ed8 0%, #059669 100%)',
        'gradient-logo-vibrant': 'linear-gradient(135deg, #2563eb 0%, #06b6d4 50%, #10b981 100%)',
        'gradient-hero-glow': 'radial-gradient(ellipse at top, rgba(37, 99, 235, 0.15), rgba(16, 185, 129, 0.15), transparent 70%)',
      }
    },
  },
  plugins: [],
}
