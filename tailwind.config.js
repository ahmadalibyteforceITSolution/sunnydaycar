/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: '#122B4A',
          'navy-dark': '#0B1D35',
          'navy-light': '#1E3F66',
          teal: '#0E7490',
          'teal-hover': '#0B5E75',
          'teal-light': '#E6F4F7',
          'teal-soft': '#F2F9FB',
          cyan: '#0E7490',
          'cyan-hover': '#0B5E75',
          'cyan-light': '#E6F4F7',
          'cyan-soft': '#F2F9FB',
          cream: '#FAF8F4',
          sand: '#F4EFE6',
          border: '#E8E2D6',
          blue: '#0E7490',
          'blue-light': '#E6F4F7',
          yellow: '#D97706',
          'yellow-hover': '#B45309',
          'yellow-light': '#FEF7E6',
          'yellow-soft': '#FDF2D6',
          sage: '#15803D',
          'sage-light': '#EEF7F1',
          pink: '#0E7490',
          'pink-hover': '#0B5E75',
          'pink-dark': '#122B4A',
          'pink-light': '#E6F4F7',
          'pink-soft': '#F2F9FB',
          slate: '#4B5B73',
          'slate-light': '#64748B',
        }
      },
      fontFamily: {
        sans: ['"Archivo"', 'system-ui', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'sans-serif'],
        heading: ['"Libre Caslon Text"', 'Georgia', 'serif'],
        display: ['"Libre Caslon Text"', 'Georgia', 'serif'],
        ui: ['"Archivo"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        'glow-cyan': '0 10px 25px -5px rgba(14, 116, 144, 0.22)',
        'glow-pink': '0 10px 25px -5px rgba(14, 116, 144, 0.22)',
        'glow-yellow': '0 10px 25px -5px rgba(217, 119, 6, 0.22)',
        'glow-navy': '0 18px 36px -12px rgba(18, 43, 74, 0.22)',
        'soft': '0 6px 24px rgba(18, 43, 74, 0.05)',
        'card': '0 12px 32px -8px rgba(18, 43, 74, 0.07)',
        'elevated': '0 20px 45px -15px rgba(18, 43, 74, 0.12)',
      }
    },
  },
  plugins: [],
}
