// tailwind.config.js - starter config for local builds
module.exports = {
  content: ["./**/*.html"],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eef2ff',
          100: '#e0e7ff',
          500: '#6366f1',
          600: '#4f46e5'
        },
        darkbg: '#0f172a'
      }
    }
  },
  plugins: [],
}