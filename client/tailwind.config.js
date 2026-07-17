/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#1F2340',
        paper: '#FAF7F0',
        'paper-dim': '#F1ECE0',
        gold: '#B08D57',
        teal: '#2F6F62',
        brick: '#A63D40',
        slate: '#5B5F73',
        bloom: '#6C5CE7',
        night: '#14162A',
        'night-dim': '#1D2038',
      },
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        body: ['"Public Sans"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(31, 35, 64, 0.06), 0 8px 24px rgba(31, 35, 64, 0.06)',
      },
    },
  },
  plugins: [],
};
