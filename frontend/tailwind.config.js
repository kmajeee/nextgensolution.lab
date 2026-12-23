/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        stone: {
          brand: '#DBDAD7',
          soft: '#E7E6E3',
          deep: '#CCCBC7',
          muted: '#A3A29E',
        },
        obsidian: {
          DEFAULT: '#222222',
          deep: '#161616',
          elevated: '#2C2C2B',
          muted: '#575652',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        editorial: '-0.035em',
        widest2: '0.22em',
      },
      boxShadow: {
        editorial: '0 24px 60px -20px rgba(34, 34, 34, 0.22)',
        darkGlow: '0 24px 70px -20px rgba(0, 0, 0, 0.55)',
      },
      animation: {
        marquee: 'marquee 34s linear infinite',
        'spin-slow': 'spin 28s linear infinite',
        'spin-slow-reverse': 'spin 36s linear infinite reverse',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
};
