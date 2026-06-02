import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          red: '#ef1010',
          redDark: '#b80000',
          green: '#007a33',
          greenDark: '#004c23',
          lime: '#28d24d',
          black: '#050505',
          mid: '#151515',
          grey: '#f5f7f5'
        }
      },
      boxShadow: {
        brand: '0 18px 60px rgba(5, 5, 5, 0.18)',
        action: '0 18px 44px rgba(239, 16, 16, 0.32)'
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(180deg, rgba(17, 17, 17, 0.9), rgba(17, 17, 17, 0.78))'
      }
    }
  },
  plugins: []
};

export default config;
