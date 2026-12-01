/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#FCF2F2',
          100: '#F9E3E4',
          200: '#F3C7C9',
          500: '#D64549',
          600: '#C63337',
          700: '#A8262A',
          800: '#8B1F23',
          900: '#721D20',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          muted: '#F5F5F7',
          warm: '#FAF9F7',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'sans-serif'],
        hand: ['"Caveat"', 'cursive'],
      },
      boxShadow: {
        subtle: '0 1px 3px rgba(16, 24, 40, 0.04), 0 1px 2px rgba(16, 24, 40, 0.03)',
        card: '0 8px 24px -6px rgba(24, 24, 27, 0.06), 0 2px 6px -1px rgba(24, 24, 27, 0.03)',
        elevated: '0 20px 40px -12px rgba(24, 24, 27, 0.12)',
      },
    },
  },
  plugins: [],
};
