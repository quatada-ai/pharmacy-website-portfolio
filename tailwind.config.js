/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FDFCF9',
          100: '#FAF7F0',
          200: '#F3EFE5',
        },
        forest: {
          50: '#EFF4EF',
          100: '#DCE7DC',
          200: '#B9CFBB',
          300: '#8FAF93',
          400: '#5F8A68',
          500: '#3E6B4C',
          600: '#2E5639',
          700: '#23452D',
          800: '#1B3624',
          900: '#14291B',
        },
        sage: {
          50: '#F4F6F1',
          100: '#E9EDE3',
          200: '#D4DCC8',
          300: '#B5C3A5',
        },
        charcoal: {
          DEFAULT: '#2B2F2C',
          soft: '#4A514C',
          muted: '#6B736D',
        },
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        display: '-0.02em',
      },
      boxShadow: {
        soft: '0 1px 2px rgba(20, 41, 27, 0.04), 0 6px 20px rgba(20, 41, 27, 0.06)',
        card: '0 1px 2px rgba(20, 41, 27, 0.05), 0 10px 28px rgba(20, 41, 27, 0.08)',
        lift: '0 4px 12px rgba(20, 41, 27, 0.08), 0 20px 44px rgba(20, 41, 27, 0.14)',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s cubic-bezier(0.22, 1, 0.36, 1) both',
        'fade-in': 'fade-in 0.35s ease-out both',
      },
    },
  },
  plugins: [],
};
