/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        sand: {
          DEFAULT: '#EFE6DD',
          50: '#FBF9F6',
          100: '#F7F2EC',
          200: '#EFE6DD',
          300: '#E3D6C9',
          400: '#D1C4B4',
        },
        sage: {
          DEFAULT: '#9CAF88',
          50: '#F4F7F1',
          100: '#E8EFE2',
          200: '#D4E0C8',
          300: '#B8CCA5',
          400: '#9CAF88',
          500: '#8A9F76',
          600: '#738A62',
          700: '#5E7152',
          800: '#4F5E45',
          900: '#424F3B',
        },
        olive: {
          DEFAULT: '#6B7D5C',
          50: '#F4F6F2',
          100: '#E5E9E0',
          200: '#CDD4C8',
          300: '#A8B49D',
          400: '#879873',
          500: '#6B7D5C',
          600: '#5F6F52',
          700: '#4F5D45',
          800: '#424C3B',
          900: '#384032',
          950: '#1F241E',
        },
        /** UI tokens: olive = structure/CTAs, sage = highlights, sand-tinted neutrals for secondary badges */
        primary: {
          50: '#F4F6F2',
          100: '#E8EDE0',
          200: '#D4DEC8',
          300: '#B8C9A8',
          400: '#A8BA94',
          500: '#9CAF88',
          600: '#879B75',
          700: '#7A8D6A',
          800: '#6B7D5C',
          900: '#556648',
          950: '#3D4635',
        },
        secondary: {
          50: '#FBF9F6',
          100: '#F3EDE6',
          200: '#E8DDD2',
          300: '#D9C9BA',
          400: '#C4B09E',
          500: '#9CAF88',
          600: '#7D8F6E',
          700: '#637456',
          800: '#4F5E45',
          900: '#3F4A38',
        },
        accent: {
          50: '#F6F8F3',
          100: '#EAEFE4',
          200: '#D8E2CF',
          300: '#BCCFAA',
          400: '#9FB88A',
          500: '#9CAF88',
          600: '#7D916C',
          700: '#637456',
          800: '#4F5E45',
          900: '#424F3B',
        },
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui', 'sans-serif'],
        'serif': ['Playfair Display', 'serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'float': 'float 3s ease-in-out infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(30px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}
