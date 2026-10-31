/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Near-black neutral bases (the logo lives on black).
        ink: {
          950: '#05070a',
          900: '#0a0d10',
          800: '#0f1317',
          700: '#161b20',
          600: '#1e242b',
        },
        // Deep green-charcoal surfaces for featured/CTA gradients (subtle brand depth).
        navy: {
          900: '#07110a',
          800: '#0b1a10',
          700: '#102516',
          600: '#18361f',
        },
        // Brand accent — electric/lime green from the TriOpSecurity logo.
        accent: {
          DEFAULT: '#63d019', // primary electric green
          soft: '#9be23c', // bright lime — text, links, highlights on dark
          deep: '#3f9d16', // deeper green — gradient ends
          muted: '#2b6a1a',
          glow: '#a6f000', // vivid lime highlight (glows)
        },
        // Metallic silver/chrome from the wordmark.
        chrome: {
          DEFAULT: '#e0e2e5',
          dim: '#aab3bb',
        },
        line: 'rgba(170, 200, 160, 0.12)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      container: {
        center: true,
        padding: { DEFAULT: '1rem', lg: '2rem' },
        screens: { '2xl': '1200px' },
      },
      boxShadow: {
        card: '0 1px 0 0 rgba(170,200,160,0.06) inset, 0 20px 40px -24px rgba(0,0,0,0.75)',
        glow: '0 0 0 1px rgba(99,208,25,0.28), 0 0 40px -8px rgba(99,208,25,0.4)',
      },
      backgroundImage: {
        'grid-faint':
          'linear-gradient(to right, rgba(170,200,160,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(170,200,160,0.05) 1px, transparent 1px)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '0.35' },
          '50%': { opacity: '0.7' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.6s ease-out both',
        'pulse-soft': 'pulse-soft 4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
