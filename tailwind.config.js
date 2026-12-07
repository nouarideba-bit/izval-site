/** Design system IZVAL pour Tailwind CSS */
module.exports = {
  content: ['./index.html', './assets/js/**/*.js'],
  theme: {
    extend: {
      colors: {
        carbone: '#0A0D10', carbone2: '#0F1418', carbone3: '#141B21',
        emeraude: '#00E676', cyan: '#00B0FF', izorange: '#EF8025',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: { izval: '20px' },
      transitionTimingFunction: { izval: 'cubic-bezier(.2,.7,.2,1)' },
    },
  },
  corePlugins: { preflight: false },
  plugins: [],
};
