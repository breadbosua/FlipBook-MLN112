/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      },
      colors: {
        theme: {
          bg: 'var(--color-bg)',
          'bg-alt': 'var(--color-bg-alt)',
          'bg-muted': 'var(--color-bg-muted)',
          text: 'var(--color-text)',
          muted: 'var(--color-muted)',
          primary: 'var(--color-primary)',
          'primary-hover': 'var(--color-primary-hover)',
          accent: 'var(--color-accent)',
          border: 'var(--color-border)',
        }
      }
    },
  },
  plugins: [],
}
