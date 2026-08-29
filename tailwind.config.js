/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        monad: {
          50: '#f4f2ff',
          100: '#ece8ff',
          200: '#dad3ff',
          300: '#beafff',
          400: '#9e81ff',
          500: '#836ef9',
          600: '#6941ee',
          700: '#582ed7',
          800: '#4825b4',
          900: '#3c2093',
          950: '#21105d',
        },
        cyber: {
          bg: '#0a0b10',
          card: '#12141f',
          cardBorder: '#23273e',
          accent: '#00ffc3',
          purple: '#836ef9',
          pink: '#ff007a',
          warning: '#f59e0b',
        }
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'Fira Code', 'Courier New', 'monospace'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'pulse-glow': 'pulseGlow 2s infinite ease-in-out',
        'scanline': 'scanline 8s linear infinite',
      },
      keyframes: {
        pulseGlow: {
          '0%, 100%': { opacity: '0.6', filter: 'drop-shadow(0 0 15px rgba(131, 110, 249, 0.4))' },
          '50%': { opacity: '1', filter: 'drop-shadow(0 0 25px rgba(131, 110, 249, 0.8))' },
        },
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(1000%)' },
        }
      }
    },
  },
  plugins: [],
}
