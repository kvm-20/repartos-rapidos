/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['DM Sans', 'Inter', 'sans-serif'],
      },
      colors: {
        brand: {
          DEFAULT: '#534AB7',
          light: '#7F77DD',
          dark: '#3D3690',
          bg: '#EEEDF9',
        },
        teal: {
          DEFAULT: '#1D9E75',
          bg: '#E6F7F2',
        },
        amber: {
          DEFAULT: '#D97706',
          bg: '#FEF3C7',
        },
        coral: {
          DEFAULT: '#D85A30',
          bg: '#FDE8E0',
        },
        danger: {
          DEFAULT: '#E24B4A',
          bg: '#FDEAEA',
        },
      },
      boxShadow: {
        card: '0 2px 12px rgba(83,74,183,0.07)',
        modal: '0 20px 60px rgba(0,0,0,0.2)',
      },
      borderRadius: {
        xl2: '14px',
      },
    },
  },
  plugins: [],
}
