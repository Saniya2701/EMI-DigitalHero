/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f6ff',
          100: '#e0ecff',
          200: '#c7ddff',
          300: '#a4c4ff',
          400: '#7fa1ff',
          500: '#2563eb', // Main primary
          600: '#1d4ed8', // Secondary
          700: '#1e40af',
          800: '#1e3a8a',
          900: '#172554',
        },
        accent: {
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
        }
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #f0f6ff 0%, #e0ecff 100%)',
        'gradient-blue': 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
        'gradient-light': 'linear-gradient(to bottom, #f8faff 0%, #f0f6ff 100%)',
      },
      backdropBlur: {
        'xs': '2px',
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
        'glow': '0 0 20px rgba(37, 99, 235, 0.2)',
      },
      animation: {
        'pulse-slow': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'slide-up': 'slideUp 0.5s ease-out',
        'fade-in': 'fadeIn 0.5s ease-out',
      },
      keyframes: {
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
