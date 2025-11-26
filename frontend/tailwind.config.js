/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx,.css}",
  ],
  theme: {
        extend: {
            colors: {
                white: '#ffffff',
                mainCyan: '#5a9994',
                lightCyan: '#adcac6',
                gold: '#f7be64',
                peach: '#fdbba5',
                darkCyan: '#125851',
            },
        },
    },
  plugins: [],
}