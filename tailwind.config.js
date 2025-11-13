/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      // ================== FONTS ==================
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'Segoe UI', 'Roboto', 'Helvetica', 'Arial'],
        serif: ['ui-serif', 'Georgia', 'Cambria', 'Times New Roman'],
        glida: ['"Glida Display"', 'serif'],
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
          DEFAULT: '#D4AF37',
          light: '#f6e27a',
          dark: '#b8962e',
        },
        glass: 'rgba(255, 255, 255, 0.1)',
      },

      // ================== BACKGROUND IMAGES ==================
      backgroundImage: {
        'gradient-dark': 'linear-gradient(to bottom, #0f0f11, #18181b)',
        'gradient-gold': 'linear-gradient(to right, #D4AF37, #f6e27a, #D4AF37)',
        'grid-overlay':
          'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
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
      // Clear and meaningful breakpoints for hi-res displays:
      //  - 3xl: 2560px (WQHD / larger monitors)
      //  - 4k: 3840px (true 4K)
      //  - 5k: 5120px (very large / 5K displays)
      screens: {
        '3xl': '2560px',
        '4k': '3840px',
        '5k': '5120px',
      },

      // ================== WIDTH CONSTRAINTS ==================
      maxWidth: {
        'screen-3xl': '2560px',
        'screen-4k': '3840px',
        'screen-5k': '5120px',
        content: '1600px',
      },

      // ================== OPTIONAL: Typeface sizing helpers ==================
      // Helpful custom font-size utilities (use like `text-4k-xl` if desired)
      fontSize: {
        // small helpers — you can remove if you prefer pure utility classes in markup
        '4k-lg': ['2.5rem', { lineHeight: '1.05' }], // large titles on 4k
        '4k-base': ['1.8rem', { lineHeight: '2.5' }], // paragraph on 4k
      },
    },
  },
  plugins: [],
};