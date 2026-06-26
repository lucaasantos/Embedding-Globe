/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'SFMono-Regular', 'Consolas', 'monospace'],
      },
      colors: {
        panel: '#101820',
        field: '#16212b',
        line: '#263746',
        signal: '#5be4c7',
        amber: '#f7c766',
        coral: '#ff8066',
      },
      boxShadow: {
        glow: '0 0 28px rgba(91, 228, 199, 0.26)',
      },
    },
  },
  plugins: [],
};
