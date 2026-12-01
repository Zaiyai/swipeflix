/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        surface: {
          DEFAULT: '#121414',
          dim: '#121414',
          bright: '#383939',
          'container-lowest': '#0d0e0f',
          'container-low': '#1b1c1c',
          container: '#1f2020',
          'container-high': '#292a2a',
          'container-highest': '#343535',
        },
        'on-surface': {
          DEFAULT: '#e3e2e2',
          variant: '#e9bcb6',
        },
        crimson: {
          DEFAULT: '#e50914',
          light: '#ffb4aa',
          dark: '#690003',
        },
        outline: {
          DEFAULT: '#af8782',
          variant: '#5e3f3b',
        },
      },
      fontFamily: {
        bebas: ['var(--font-bebas-neue)'],
        'space-grotesk': ['var(--font-space-grotesk)'],
        inter: ['var(--font-inter)'],
      },
      maxWidth: {
        'app': '448px',
      },
    },
  },
  plugins: [],
};
