/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Surfaces, darkest to lightest
        canvas: '#08090c',
        surface: { DEFAULT: '#0e1015', 2: '#14171e', 3: '#1b1f28' },
        // Text
        fg: { DEFAULT: '#eceef3', soft: '#b6bccb', muted: '#8189a0', faint: '#565d70' },
        line: { DEFAULT: 'rgba(255,255,255,0.07)', strong: 'rgba(255,255,255,0.13)' },
        accent: { DEFAULT: '#6b8cff', soft: '#93abff', deep: '#4a67e0' },
        violet: '#a48bff',
        cyan: '#5ad1e6',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      maxWidth: { content: '1160px' },
      borderRadius: { xl2: '1.125rem' },
      boxShadow: {
        soft: '0 1px 0 0 rgba(255,255,255,0.04) inset, 0 20px 40px -24px rgba(0,0,0,0.7)',
        lift: '0 1px 0 0 rgba(255,255,255,0.06) inset, 0 30px 60px -30px rgba(0,0,0,0.85)',
      },
      keyframes: {
        pulse2: { '0%,100%': { opacity: '1' }, '50%': { opacity: '0.35' } },
        wave: { '0%,100%': { transform: 'scaleY(0.35)' }, '50%': { transform: 'scaleY(1)' } },
      },
      animation: {
        pulse2: 'pulse2 2.4s ease-in-out infinite',
        wave: 'wave 1.6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
