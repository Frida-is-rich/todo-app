/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', '"SF Pro Display"', '"SF Pro Text"', '"Helvetica Neue"', '"PingFang SC"', '"Hiragino Sans GB"', 'sans-serif'],
      },
      colors: {
        apple: {
          blue: '#007aff',
          'blue-dark': '#0a84ff',
          green: '#34c759',
          'green-dark': '#30d158',
          orange: '#ff9500',
          'orange-dark': '#ff9f0a',
          red: '#ff3b30',
          'red-dark': '#ff453a',
          gray: {
            bg: '#f5f5f7',
            text: '#1d1d1f',
            'text-dark': '#f5f5f7',
            secondary: '#86868b',
            border: '#d1d1d6',
            'border-dark': '#48484a',
            card: '#ffffff',
            'card-dark': '#1c1c1e',
            'card-hover-dark': '#2c2c2e',
            'filter-bg': '#e8e8ed',
            'filter-bg-dark': '#2c2c2e',
            'filter-active': '#3a3a3c',
            placeholder: '#c7c7cc',
            'placeholder-dark': '#636366',
            'muted-dark': '#636366',
          }
        }
      },
      boxShadow: {
        'apple-sm': '0 1px 3px rgba(0,0,0,0.04)',
        'apple-sm-dark': '0 1px 3px rgba(0,0,0,0.3)',
        'apple-md': '0 4px 16px rgba(0,0,0,0.08)',
        'apple-md-dark': '0 4px 16px rgba(0,0,0,0.4)',
        'apple-btn': '0 4px 12px rgba(52, 199, 89, 0.35)',
        'apple-btn-dark': '0 4px 12px rgba(48, 209, 88, 0.4)',
        'apple-focus': '0 0 0 4px rgba(0, 122, 255, 0.15)',
        'apple-focus-dark': '0 0 0 4px rgba(10, 132, 255, 0.25)',
      },
      animation: {
        'slide-in': 'slideIn 0.45s cubic-bezier(0.34, 1.56, 0.64, 1) both',
        'slide-out': 'slideOut 0.4s cubic-bezier(0.4, 0, 0.2, 1) forwards',
        'fade-in': 'fadeIn 0.4s ease',
        'check-bounce': 'checkBounce 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
        'check-mark': 'checkMark 0.3s cubic-bezier(0.4, 0, 0.2, 1) 0.1s both',
        'complete-flash': 'completeFlash 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
        'spin-sun': 'spinSun 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
      },
      keyframes: {
        slideIn: {
          from: { opacity: '0', transform: 'translateY(-12px) scale(0.97)' },
          to: { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        slideOut: {
          '0%': { opacity: '1', transform: 'translateX(0) scale(1)', maxHeight: '80px', marginBottom: '8px', paddingTop: '16px', paddingBottom: '16px' },
          '50%': { opacity: '0', transform: 'translateX(40px) scale(0.95)' },
          '100%': { opacity: '0', transform: 'translateX(40px) scale(0.9)', maxHeight: '0', marginBottom: '0', paddingTop: '0', paddingBottom: '0' },
        },
        fadeIn: {
          from: { opacity: '0', transform: 'translateY(8px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        checkBounce: {
          '0%': { transform: 'scale(1)' },
          '40%': { transform: 'scale(1.25)' },
          '100%': { transform: 'scale(1)' },
        },
        checkMark: {
          from: { opacity: '0', transform: 'rotate(45deg) translateY(-1px) scale(0)' },
          to: { opacity: '1', transform: 'rotate(45deg) translateY(-1px) scale(1)' },
        },
        completeFlash: {
          '0%': { transform: 'scale(1)' },
          '30%': { transform: 'scale(1.02)' },
          '100%': { transform: 'scale(1)' },
        },
        spinSun: {
          from: { transform: 'rotate(0deg) scale(1)', opacity: '1' },
          to: { transform: 'rotate(90deg) scale(0.5)', opacity: '0' },
        },
      },
    },
  },
  plugins: [],
}
