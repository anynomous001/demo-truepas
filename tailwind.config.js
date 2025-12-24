/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#0a0f1a',
        card: '#111827',
        primary: '#3b82f6',
        success: '#22c55e',
        'text-primary': '#f8fafc',
        'text-secondary': '#94a3b8',
        border: '#1e293b',
      },
    },
  },
  plugins: [],
}

