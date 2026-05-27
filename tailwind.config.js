/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        aqua: {
          50: '#ecfffc',
          100: '#ccfbf1',
          500: '#18b7aa',
          600: '#10978d',
        },
        skySoft: '#dff3ff',
        honey: '#ffe59a',
        ink: '#24323a',
      },
      boxShadow: {
        soft: '0 20px 50px rgba(31, 79, 89, 0.12)',
        card: '0 12px 30px rgba(31, 79, 89, 0.1)',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
