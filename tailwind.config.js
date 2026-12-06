/** @type {import('tailwindcss').Config} */

/*
 * Theme-aware color tokens.
 *
 * Every brand color is backed by two CSS variables (see src/index.css):
 *   --bg-<name>  used for surfaces (bg-*, gradients, ring offsets)
 *   --fg-<name>  used for foregrounds (text-*, fill, stroke, placeholder, rings…)
 *
 * In light mode both are identical, so the original design is untouched.
 * In dark mode (`html.dark`) they diverge: light surfaces become deep velvet,
 * text tokens become luminous, and dark brand surfaces (forest, deep, ink…)
 * stay dark so `text-ivory` on them always remains readable.
 */
const TOKENS = [
  'ivory', 'cream', 'champagne', 'mist', 'forest', 'emerald', 'deep', 'maroon',
  'gold', 'ink', 'moss', 'hairline', 'leaf', 'alert',
  'paper', 'blush', 'rose', 'taupe', 'noir', 'sage', 'garnet',
];

// Border tokens that behave like surfaces (dividers, card outlines) rather than
// like foreground accents (outlined buttons such as `border-forest text-forest`).
const SURFACE_BORDERS = ['ivory', 'cream', 'mist', 'hairline', 'paper', 'blush'];

const v = (name) => `rgb(var(${name}) / <alpha-value>)`;
const palette = (pick) => Object.fromEntries(TOKENS.map((t) => [t, v(pick(t))]));

const bg = {
  ...palette((t) => `--bg-${t}`),
  // Theme-independent tones for elements that sit on photos or always-dark bands
  pearl: v('--fg-ivory'), // always light
  onyx: v('--on-gold'), // always dark
};
const fg = palette((t) => `--fg-${t}`);
const border = palette((t) => (SURFACE_BORDERS.includes(t) ? `--bg-${t}` : `--fg-${t}`));

export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      // Storefront tokens — Velvet Burgundy, Satin Gold & Pearl Ivory
      // Admin panel extra tokens — Champagne & Rose palette
      colors: bg,
      textColor: fg,
      placeholderColor: fg,
      fill: fg,
      stroke: fg,
      ringColor: fg,
      caretColor: fg,
      accentColor: fg,
      outlineColor: fg,
      textDecorationColor: fg,
      borderColor: border,
      divideColor: border,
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
        soft: 'var(--shadow-soft)',
      },
      aspectRatio: {
        '4/5': '4 / 5',
      },
    },
  },
  plugins: [],
};
