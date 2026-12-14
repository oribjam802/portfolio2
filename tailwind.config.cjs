/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        ZenKaku: ['Zen Kaku Gothic New', 'sans-serif'],
        Rokkitt: ['Rokkitt', 'sans-serif'],
        SchibstedGrotesk: ['Schibsted Grotesk', 'sans-serif'],
      },
      colors: {
        primary: {
          50: '#f0f4ff',
          100: '#e0e7ff',
          200: '#c7d2fe',
          300: '#a5b4fc',
          400: '#818cf8',
          500: '#6366f1',
          600: '#4f46e5',
          700: '#4338ca',
          800: '#3730a3',
          900: '#312e81',
        },
        secondary: {
          50: '#faf5ff',
          100: '#f3e8ff',
          200: '#e9d5ff',
          300: '#d8b4fe',
          400: '#c084fc',
          500: '#a855f7',
          600: '#9333ea',
          700: '#7c3aed',
          800: '#6b21a8',
          900: '#581c87',
        },
      },
      letterSpacing: {
        extraWide: '0.4em',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'slide-in': 'slideIn 0.6s ease-out',
        'slide-line-up': 'slideLineUp 1.8s ease-in-out infinite',
        'slide-line-down': 'slideLineDown 1.8s ease-in-out infinite',
        scroll: 'scroll 2s infinite',
      },
      keyframes: {
        scroll: {
          '0%': { opacity: '0', top: '30%' },
          '50%': { opacity: '1' },
          '100%': { opacity: '0', top: '60%' },
        },
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideIn: {
          '0%': { opacity: '0', transform: 'translateX(-20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideLineDown: {
          '0%': { height: '0', top: '0' },
          '30%': { height: '100%', top: '0' },
          '100%': { height: '100%', top: '100%' },
        },
        slideLineUp: {
          '0%': { height: '0', bottom: '0' },
          '30%': { height: '100%', bottom: '0' },
          '100%': { height: '100%', bottom: '100%' },
        },
      },
    },
  },
  plugins: [],
}
