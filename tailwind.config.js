module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: '#FFB74D',
        accent: '#9CC0FF',
        glass: 'rgba(255,255,255,0.65)',
        'glass-dark': 'rgba(255,255,255,0.08)'
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
      },
      borderRadius: {
        '3xl': '28px'
      }
    },
  },
  plugins: [],
}
