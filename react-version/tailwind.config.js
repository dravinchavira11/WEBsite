/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          primary: '#1B2A4A',
          accent: '#D97706',
          dark: '#0F172A',
        },
      },
    },
  },
  plugins: [],
};
