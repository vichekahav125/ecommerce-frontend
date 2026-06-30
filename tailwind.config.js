/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class'],
  content: ['./index.html','./src/**/*.{vue,ts,js,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: '#2563EB',
        slate900: '#0F172A',
        slate800: '#1E293B',
        success: '#22C55E',
        danger: '#EF4444',
        background: '#F8FAFC',
      },
      boxShadow: {
        premium: '0 12px 40px rgba(2, 6, 23, 0.12)',
      },
      screens: {
        mobile: '320px',
        tablet: '768px',
        laptop: '1024px',
        desktop: '1440px',
      },
    },
  },
  plugins: [require('@tailwindcss/forms')],
}

