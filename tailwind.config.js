/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Deep, near-black charcoal base + navy surfaces + restrained cyan accent
        ink: {
          950: '#05070d',
          900: '#080b14',
          800: '#0d1220',
          700: '#131a2c',
          600: '#1b2438',
        },
        navy: {
          900: '#0a1020',
          800: '#0f1830',
          700: '#15213f',
          600: '#1d2c52',
        },
        accent: {
          DEFAULT: '#38bdf8',
          soft: '#5fd0fb',
          deep: '#0ea5e9',
          muted: '#1e6a8e',
        },
        line: 'rgba(148, 173, 214, 0.12)',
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
        card: '0 1px 0 0 rgba(148,173,214,0.06) inset, 0 20px 40px -24px rgba(0,0,0,0.7)',
        glow: '0 0 0 1px rgba(56,189,248,0.25), 0 0 40px -8px rgba(56,189,248,0.35)',
      },
      backgroundImage: {
        'grid-faint':
          'linear-gradient(to right, rgba(148,173,214,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,173,214,0.05) 1px, transparent 1px)',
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
