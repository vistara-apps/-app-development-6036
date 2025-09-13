/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(210, 25%, 95%)',
        accent: 'hsl(160, 70%, 45%)',
        danger: 'hsl(0, 70%, 50%)',
        primary: 'hsl(210, 70%, 50%)',
        success: 'hsl(144, 60%, 40%)',
        surface: 'hsl(0, 0%, 100%)',
        warning: 'hsl(38, 90%, 50%)',
        'text-primary': 'hsl(210, 25%, 20%)',
        'text-secondary': 'hsl(210, 25%, 50%)',
      },
      borderRadius: {
        'xs': '4px',
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
        'xl': '24px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '16px',
        'xl': '24px',
        'xxl': '32px',
      },
      boxShadow: {
        'card': '0 8px 24px hsla(210, 25%, 20%, 0.12)',
        'modal': '0 16px 48px hsla(210, 25%, 20%, 0.24)',
      },
    },
  },
  plugins: [],
}