/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Storefront tokens — Velvet Burgundy, Satin Gold & Pearl Ivory
        ivory: '#FAF6EE',
        cream: '#F3EAD8',
        champagne: '#E8D0A3',
        mist: '#EFE3DA',
        forest: '#4A0E1B',
        emerald: '#6B1829',
        deep: '#2D0710',
        maroon: '#7C1D2E',
        gold: '#C9A253',
        ink: '#241317',
        moss: '#6B5357',
        hairline: '#DFD1BE',
        leaf: '#2F7A50',
        alert: '#B3261E',
        // Admin panel extra tokens — Champagne & Rose palette (Enhanced contrast & legibility)
        paper: '#FFFFFF',
        blush: '#F0DBD4',
        rose: '#B86F5C',
        taupe: '#4A3F39',
        noir: '#171514',
        sage: '#265C34',
        garnet: '#9A2626',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Montserrat', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        wordmark: '0.18em',
        logo: '0.3em',
        label: '0.14em',
      },
      transitionTimingFunction: {
        luxe: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      maxWidth: {
        page: '1280px',
      },
      boxShadow: {
        soft: '0 12px 40px rgba(45, 7, 16, 0.08)',
      },
      aspectRatio: {
        '4/5': '4 / 5',
      },
    },
  },
  plugins: [],
};
