/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        nuit: '#090C0E',
        nuit2: '#0E1316',
        cyan: '#00B0FF',
        brume: '#94A3B8',
        emeraude: '#00E676',
        or: '#FBBF24',
        platine: '#E2E8F0',
        izorange: '#EF8025',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
      boxShadow: {
        halo: '0 0 60px -10px rgba(0,230,118,.45)',
        or: '0 0 50px -12px rgba(251,191,36,.55)',
      },
    },
  },
  plugins: [],
}
