/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        burgundy: {
          DEFAULT: '#722F37',
          light: '#8B3A44',
          dark: '#4A1C22',
          deep: '#301014',
        },
        ivory: {
          DEFAULT: '#F4EDE0',
          warm: '#FAF6EE',
          dark: '#E2D6C3',
          muted: '#C9BCAB',
        },
        midnight: {
          DEFAULT: '#171510',
          dark: '#0D0B08',
          deep: '#070605',
          surface: '#221F18',
        },
        gold: {
          DEFAULT: '#B69B76',
          light: '#D4C0A1',
          shimmer: '#EAD7BD',
          dark: '#8E734F',
        },
        brown: {
          DEFAULT: '#4D382C',
          dark: '#34251D',
          light: '#6E5242',
        },
      },
      fontFamily: {
        cormorant: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        amiri: ['"Amiri"', 'serif'],
        cairo: ['"Cairo"', 'sans-serif'],
        handwritten: ['"Caveat"', '"Dancing Script"', 'cursive'],
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      keyframes: {
        kenburns: {
          '0%': { transform: 'scale(1) translate(0, 0)' },
          '50%': { transform: 'scale(1.08) translate(-1%, -1%)' },
          '100%': { transform: 'scale(1.12) translate(1%, 0.5%)' },
        },
        breathe: {
          '0%, 100%': { opacity: '0.4', transform: 'scale(0.98)' },
          '50%': { opacity: '1', transform: 'scale(1.03)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        kenburns: 'kenburns 30s ease-in-out infinite alternate',
        breathe: 'breathe 4s ease-in-out infinite',
        float: 'float 6s ease-in-out infinite',
        shimmer: 'shimmer 8s linear infinite',
      },
    },
  },
  plugins: [],
}
