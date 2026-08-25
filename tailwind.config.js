/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        hockey: {
          navy: '#060d1f',
          dark: '#0a1428',
          card: '#0f1d38',
          border: '#1e3258',
          blue: '#0066cc',
          ice: '#00a8e8',
          iceLight: '#64d2ff',
          glow: '#00f0ff',
          silver: '#94a3b8',
          accent: '#ff4d4d'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Rubik', 'Poppins', 'sans-serif']
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'ice-glow': 'radial-gradient(ellipse at center, rgba(0, 168, 232, 0.15) 0%, rgba(6, 13, 31, 0) 70%)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        }
      }
    },
  },
  plugins: [],
}
