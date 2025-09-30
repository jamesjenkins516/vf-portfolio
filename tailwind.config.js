/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        lavender: {
          50: '#f6f3f7',
          100: '#eee7f1',
          200: '#d9ccdf',
          300: '#b7a2c4',
          400: '#9b84ad',
          500: '#7f6994', // top bar / footer
          600: '#6e5a78',
          700: '#57485f',
          800: '#473b4f',
          900: '#3b3342',
        },
        peach: {
          300: '#ffd7bf',
          400: '#f7c0a9',
          500: '#f2b59b', // italic accent
          600: '#e39a7f',
        },
      },
    },
  },
  plugins: [],
}
