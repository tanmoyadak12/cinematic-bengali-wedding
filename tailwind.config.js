/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        maroon: {
          50: '#fdf3f3',
          100: '#f9e0e0',
          200: '#eec1c1',
          300: '#dd9494',
          400: '#c76262',
          500: '#b13c3c',
          600: '#962c2c',
          700: '#7c2424',
          800: '#671f1f',
          900: '#4a1616',
          950: '#2e0d0d',
        },
        ivory: {
          50: '#fffefa',
          100: '#fdf9ef',
          200: '#f7efdb',
          300: '#ecdfc0',
        },
        gold: {
          100: '#fbf3d5',
          200: '#f5e3a8',
          300: '#eccf74',
          400: '#dfb64a',
          500: '#c99a2e',
          600: '#a97c1f',
          700: '#856018',
          800: '#5f4511',
        },
      },
      fontFamily: {
        bengali: ['"Noto Serif Bengali"', 'serif'],
        bengaliBody: ['"Hind Siliguri"', 'sans-serif'],
        cormorant: ['"Cormorant Garamond"', 'serif'],
      },
      boxShadow: {
        ornate: '0 0 0 1px rgba(201,154,46,.4), 0 0 0 5px rgba(201,154,46,.15), 0 12px 34px rgba(74,22,22,.18)',
        frame: '0 0 0 3px #f5e3a8, 0 0 0 5px #a97c1f, 0 16px 40px rgba(74,22,22,.25)',
      },
      keyframes: {
        'slow-spin': { to: { transform: 'rotate(360deg)' } },
        'petal-fall': {
          '0%': { transform: 'translateY(-8%) translateX(0) rotate(0deg)', opacity: '0' },
          '10%': { opacity: '0.85' },
          '100%': { transform: 'translateY(105vh) translateX(6vw) rotate(320deg)', opacity: '0' },
        },
        'glow-rise': {
          '0%': { transform: 'translateY(0) scale(1)', opacity: '0' },
          '15%': { opacity: '0.9' },
          '100%': { transform: 'translateY(-70vh) scale(1.4)', opacity: '0' },
        },
        'sway': {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        },
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        'slow-spin': 'slow-spin 40s linear infinite',
        'petal-fall': 'petal-fall linear infinite',
        'glow-rise': 'glow-rise ease-in infinite',
        sway: 'sway 5s ease-in-out infinite',
        'fade-up': 'fade-up .8s ease-out both',
        shimmer: 'shimmer 6s linear infinite',
      },
    },
  },
  plugins: [],
};
