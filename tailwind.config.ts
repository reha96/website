import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Inter', 'Inter Fallback', 'system-ui', 'sans-serif'],
      },
      colors: {
        // ── "Roman Consul" printmaking ink palette ──
        // Indigo / slate scale (maps to existing glaucous-* utilities)
        glaucous: {
          50:  '#ECEEF4',
          100: '#D8DCE9',
          200: '#B8C0D6',
          300: '#96A2BF',
          400: '#75869E',
          500: '#5E6B94',
          600: '#4E587F',
          700: '#3E476B',
          800: '#2D3452',
          900: '#1D2238',
        },
        // Cinnabar vermilion accent (maps to existing coral-* utilities)
        coral: {
          50:  '#FCEEEB',
          100: '#F8D8D2',
          200: '#F0B1A5',
          300: '#E78978',
          400: '#DF6651',
          500: '#D64E38',
          600: '#C83F2D',
          700: '#A33021',
          800: '#7D2418',
          900: '#541810',
        },
        // Obsidian / chalk neutrals (maps to existing charcoal-* utilities)
        charcoal: {
          50:  '#F2F2F0',
          100: '#E5E6EA',
          200: '#DBDCE2',
          300: '#9CA4B8',
          400: '#384057',
          500: '#2D3346',
          600: '#252A3A',
          700: '#212431',
          800: '#171922',
          900: '#0E0E11',
          950: '#08080A',
        },
        // Roman gold highlight
        gold: {
          DEFAULT: '#EAD14E',
          500: '#EAD14E',
        },
        // Semantic aliases
        primary: {
          light: '#4E587F',
          dark: '#75869E',
          DEFAULT: '#4E587F',
        },
        accent: {
          light: '#C83F2D',
          dark: '#D64E38',
          DEFAULT: '#C83F2D',
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic':
          'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
}
export default config
