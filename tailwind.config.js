/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: ['class'],
  theme: {
    extend: {
      colors: {
        ink: '#0B1020',
        mist: '#EEF2FF',
        accent: '#1D4ED8',
        coral: '#F97316',
        mint: '#0F766E',
      },
      boxShadow: {
        panel: '0 24px 80px rgba(15, 23, 42, 0.12)',
        glow: '0 0 0 1px rgba(255,255,255,0.08), 0 20px 60px rgba(59, 130, 246, 0.18)',
      },
      backgroundImage: {
        grid:
          'linear-gradient(to right, rgba(148, 163, 184, 0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184, 0.12) 1px, transparent 1px)',
      },
      fontFamily: {
        display: ['"Sora"', 'sans-serif'],
        body: ['"DM Sans"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
