export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      colors: {
        surface: {
          950: '#070A12',
          900: '#0B101D',
          850: '#101729',
          800: '#151E32',
          700: '#1E2942',
        },
      },
    },
  },
  plugins: [],
};
