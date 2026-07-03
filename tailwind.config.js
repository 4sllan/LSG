import PrimeUI from 'tailwindcss-primeui';

module.exports = {
  // Define que o modo escuro do Tailwind será ativado pela classe .app-dark
  darkMode: ['class', '.app-dark'],
  content: {
    files: [
      // all directories and extensions will correspond to your Nuxt config
      './components/**/*.{vue,js,jsx,mjs,ts,tsx}',
      './layouts/**/*.{vue,js,jsx,mjs,ts,tsx}',
      './pages/**/*.{vue,js,jsx,mjs,ts,tsx}',
      './plugins/**/*.{js,ts,mjs}',
      './composables/**/*.{js,ts,mjs}',
      './utils/**/*.{js,ts,mjs}',
      './{A,a}pp.{vue,js,jsx,mjs,ts,tsx}',
      './{E,e}rror.{vue,js,jsx,mjs,ts,tsx}',
      './app.config.{js,ts,mjs}',
      './app/spa-loading-template.html',
    ],
  },
  theme: {
    fontFamily: {
      poppins: ['Poppins', 'sans-serif'],
    },
    extend: {
      colors: {
        transparent: 'transparent',
        current: 'currentColor',
        // Suas cores customizadas protegidas
        primary: '#053068',
        secondary: '#1A5EBF',
        accent: '#F6FAFF',
        white: '#FFFFFF',
        black: '#484848',
        'dark-gray': '#4b5f82',
        'light-gray': '#B4B4B4',
        'medium-gray': '#707070',
      },
    },
  },
  plugins: [PrimeUI],
};
