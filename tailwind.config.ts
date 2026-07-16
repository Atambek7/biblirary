import type { Config } from "tailwindcss"

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          50: '#FFF9E6',
          100: '#FFF0BF',
          200: '#FFE699',
          300: '#FFD966',
          400: '#D4A843',
          500: '#C5960C',
          600: '#A67C00',
          700: '#8C6900',
          800: '#735600',
          900: '#5C4400',
        },
        dark: {
          50: '#F5F5F5',
          100: '#E5E5E5',
          200: '#CCCCCC',
          300: '#B3B3B3',
          400: '#999999',
          500: '#808080',
          600: '#4A4A4A',
          700: '#2D2D2D',
          800: '#1A1A1A',
          900: '#0D0D0D',
          950: '#080808',
        },
        cream: {
          50: '#FFFDF7',
          100: '#FFF8E7',
          200: '#FFF0C2',
          300: '#FFE59A',
          400: '#FFD56B',
          500: '#F5C242',
          600: '#E5A832',
          700: '#C48828',
          800: '#9E6B24',
          900: '#805822',
        }
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
export default config
