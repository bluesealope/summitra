/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: '#183D32',
          50: '#F0F6F3',
          100: '#DFECE6',
          200: '#BFDACD',
          300: '#94C1AE',
          400: '#5F9F86',
          500: '#183D32',
          600: '#14332A',
          700: '#102A22',
          800: '#0C201A',
          900: '#071511',
        },
        sage: {
          DEFAULT: '#82977B',
          50: '#F6F8F5',
          100: '#EAEFE9',
          200: '#D6DFD4',
          300: '#B8C7B4',
          400: '#9BAF96',
          500: '#82977B',
          600: '#677B61',
          700: '#4F5E4B',
          800: '#384335',
          900: '#232A21',
        },
        cream: {
          DEFAULT: '#F4F1E8',
          50: '#FDFAF4',
          100: '#F4F1E8',
          200: '#E6E0CF',
          300: '#D5CBB2',
          400: '#BDB191',
        },
        summitDark: {
          DEFAULT: '#242B27',
          light: '#2E3732',
          lighter: '#3B4640',
          card: '#1D2320',
          border: '#333D37',
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Space Grotesk"', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(24, 61, 50, 0.08)',
        'soft-dark': '0 4px 20px -2px rgba(0, 0, 0, 0.4)',
        'glow': '0 0 25px rgba(130, 151, 123, 0.35)',
      }
    },
  },
  plugins: [],
}
