/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        stone: {
          brand: '#DBDAD7',
          soft: '#ECEBE8',
          deep: '#C4C3BF',
          muted: '#A3A29E',
        },
        obsidian: {
          DEFAULT: '#222222',
          deep: '#161616',
          card: '#2A2A29',
          elevated: '#31312F',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        editorial: '-0.04em',
        widest2: '0.24em',
      },
      boxShadow: {
        indigoGlow: '0 24px 60px -20px rgba(0, 0, 0, 0.6)',
        cyanGlow: '0 0 42px -14px rgba(219, 218, 215, 0.35)',
        cardLift: '0 30px 70px -24px rgba(0, 0, 0, 0.78), 0 0 0 1px rgba(219, 218, 215, 0.22)',
      },
      animation: {
        marquee: 'marquee 38s linear infinite',
        'spin-slow': 'spin 30s linear infinite',
        'spin-slow-reverse': 'spin 40s linear infinite reverse',
        'pulse-glow': 'pulseGlow 6s ease-in-out infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.35', transform: 'scale(1)' },
          '50%': { opacity: '0.62', transform: 'scale(1.05)' },
        },
      },
    },
  },
  plugins: [],
};
