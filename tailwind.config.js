/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        ink: '#0A1B33',
        paper: '#F6F7F9',
        mint: {
          50: '#E9FBF3',
          100: '#D0F5E4',
          200: '#A4EBD0',
          300: '#6FDFB8',
          400: '#3ECF9F',
          500: '#20BE8C',
          600: '#14A175',
          700: '#0F7F5D',
          800: '#0C5F45',
          900: '#0A4531',
          950: '#052A1E',
        },
        // legacy accent classes resolve onto the mint family
        emerald: {
          50: '#E9FBF3',
          100: '#D0F5E4',
          200: '#A4EBD0',
          300: '#6FDFB8',
          400: '#3ECF9F',
          500: '#20BE8C',
          600: '#14A175',
          700: '#0F7F5D',
          800: '#0C5F45',
          900: '#0A4531',
        },
        brand: {
          emerald: '#20BE8C',
          'emerald-dark': '#14A175',
          'emerald-deep': '#0F7F5D',
          navy: '#0B2545',
          'navy-2': '#12315C',
          'navy-3': '#1B4270',
        },
        surface: {
          light: '#F6F7F9',
          dark: '#0B2545',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'glow': '0 0 40px -8px rgba(32, 190, 140, 0.35)',
        'card': '0 1px 2px rgba(10, 27, 51, 0.05), 0 8px 24px -12px rgba(10, 27, 51, 0.12)',
        'card-dark': '0 8px 30px -8px rgba(0, 0, 0, 0.5)',
      },
      animation: {
        'gradient-x': 'gradient-x 8s ease infinite',
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 9s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 4s ease-in-out infinite',
        'marquee': 'marquee 30s linear infinite',
      },
      keyframes: {
        'gradient-x': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '0.5' },
          '50%': { opacity: '1' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
}
