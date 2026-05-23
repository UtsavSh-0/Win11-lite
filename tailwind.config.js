/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Segoe UI', 'system-ui', 'sans-serif'],
      },
      colors: {
        win: {
          bg: '#1a1a2e',
          surface: 'rgba(32,32,48,0.85)',
          border: 'rgba(255,255,255,0.08)',
          accent: '#0078d4',
          accentHover: '#1084d8',
          text: '#e8e8ec',
          muted: 'rgba(232,232,236,0.6)',
          glass: 'rgba(255,255,255,0.05)',
          glassHover: 'rgba(255,255,255,0.1)',
        }
      },
      backdropBlur: {
        win: '20px',
      },
      animation: {
        'boot-progress': 'bootProgress 2s ease-in-out forwards',
      },
      keyframes: {
        bootProgress: {
          '0%': { width: '0%' },
          '100%': { width: '100%' },
        }
      }
    },
  },
  plugins: [],
}
