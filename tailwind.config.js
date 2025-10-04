/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
     fontFamily: {
     glida: ['"Glida Display"', 'serif'], // or just "Glida"
     },
      colors: {
        primary: {
          DEFAULT: '#0f0f11',
          light: '#18181b',
        },
        secondary: {
          DEFAULT: '#23262b',
        },
        accent: {
          DEFAULT: '#6366f1', // indigo-500
          light: '#818cf8',   // indigo-400
          dark: '#4f46e5',    // indigo-600
        },
      },
      backgroundImage: {
        'gradient-dark': 'linear-gradient(to bottom, #0f0f11, #18181b)',
      },
      animation: {
        'fade-in': 'fadeIn 0.8s ease-in-out',
        'slide-up': 'slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      screens: {
        '3xl': '1920px', // 👈 custom breakpoint for 32-inch screens
      },
      maxWidth: {
        'screen-3xl': '1920px', // 👈 constrain containers nicely on big screens
      },
    },
  },
  plugins: [],
};