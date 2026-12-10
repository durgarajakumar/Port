/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        surface: {
          dark: '#09090B',
          card: '#111114',
          border: '#27272A',
        },
        signal: {
          cyan: '#06B6D4',
          indigo: '#6366F1',
        },
      },
      boxShadow: {
        'glow-cyan': '0 0 32px -8px rgba(6, 182, 212, 0.25)',
        'glow-indigo': '0 0 32px -8px rgba(99, 102, 241, 0.25)',
      },
    },
  },
  plugins: [],
};
