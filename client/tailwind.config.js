/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Sora"', 'Inter', 'ui-sans-serif', 'system-ui'],
        display: ['"CalSans"', 'Poppins', 'Inter', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#f5f7ff',
          100: '#ecefff',
          200: '#d8ddff',
          300: '#b8c2ff',
          400: '#8f9eff',
          500: '#6b73ff',
          600: '#4b55e3',
          700: '#3d44b1',
          800: '#2c327d',
          900: '#1f2354',
        },
        accent: {
          50: '#fff5f7',
          100: '#ffe3ec',
          200: '#fecdd8',
          300: '#fda4c3',
          400: '#fb6fa3',
          500: '#f43f8c',
          600: '#db1d73',
          700: '#b0105d',
        },
        success: {
          100: '#ecfdf5',
          500: '#34d399',
          600: '#059669',
        },
        slate: {
          950: '#0b1220',
        },
      },
      boxShadow: {
        soft: '0 30px 60px -35px rgba(15, 23, 42, 0.45)',
        frosted: '0 20px 50px -30px rgba(15, 23, 42, 0.65)',
        card: '0 15px 35px -25px rgba(15, 23, 42, 0.4)',
      },
      borderRadius: {
        '4xl': '2.5rem',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        fadeIn: {
          '0%': { opacity: 0, transform: 'translateY(10px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        fadeIn: 'fadeIn 0.8s ease forwards',
      },
    },
  },
  plugins: [],
}
