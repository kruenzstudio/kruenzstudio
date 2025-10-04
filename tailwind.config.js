/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      // ================== FONTS ==================
      fontFamily: {
        glida: ['"Glida Display"', 'serif'], // Elegant serif display font
      },

      // ================== COLORS ==================
      colors: {
        primary: {
          DEFAULT: '#0f0f11',
          light: '#18181b',
          dark: '#0a0a0a',
        },
        secondary: {
          DEFAULT: '#23262b',
          light: '#2f3238',
        },
        accent: {
          DEFAULT: '#D4AF37',   // gold tone
          light: '#f6e27a',     // soft gold
          dark: '#b8962e',      // deep gold
        },
        glass: 'rgba(255, 255, 255, 0.1)',
      },

      // ================== BACKGROUND IMAGES ==================
      backgroundImage: {
        'gradient-dark': 'linear-gradient(to bottom, #0f0f11, #18181b)',
        'gradient-gold': 'linear-gradient(to right, #D4AF37, #f6e27a, #D4AF37)',
        'grid-overlay':
          'linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)',
      },

      // ================== BLUR / SHADOW DEPTH ==================
      backdropBlur: {
        xs: '2px',
        sm: '4px',
        md: '8px',
        lg: '12px',
        xl: '20px',
        '2xl': '30px',
        '3xl': '40px',
      },

      boxShadow: {
        glow: '0 0 20px rgba(212, 175, 55, 0.3)',
        'glow-strong': '0 0 45px rgba(212, 175, 55, 0.5)',
      },

      // ================== ANIMATIONS ==================
      animation: {
        'fade-in': 'fadeIn 0.8s ease-in-out',
        'slide-up': 'slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
        'float-slow': 'float 10s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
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
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '1', boxShadow: '0 0 20px rgba(212,175,55,0.3)' },
          '50%': { opacity: '0.8', boxShadow: '0 0 45px rgba(246,226,122,0.6)' },
        },
      },

      // ================== SCREEN BREAKPOINTS ==================
      screens: {
        '3xl': '1920px', // for 32" or 4K monitors
        '4xl': '2560px', // for ultra-wide / 5K displays
      },

      // ================== WIDTH CONSTRAINTS ==================
      maxWidth: {
        'screen-3xl': '1920px', // ideal for 32"
        'screen-4xl': '2560px',
        content: '1600px', // perfect readable max for text sections
      },
    },
  },
  plugins: [],
};