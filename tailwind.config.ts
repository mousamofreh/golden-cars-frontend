import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        golden: {
          50: '#fffbf0',
          100: '#fff7e6',
          200: '#ffeccc',
          300: '#ffe0b3',
          400: '#ffd699',
          500: '#ffcc80',
          600: '#ffb84d',
          700: '#ff9800',
          800: '#e68900',
          900: '#cc7700',
        },
        navy: {
          50: '#f0f4f8',
          100: '#e1e9f1',
          200: '#c3d3e3',
          300: '#a5bdd5',
          400: '#87a7c7',
          500: '#6991b9',
          600: '#4b7bab',
          700: '#2d659d',
          800: '#1a3a52',
          900: '#0d1f2d',
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        arabic: ['var(--font-arabic)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
export default config
