/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'senior-blue': '#0062ff',
        'senior-blue-dark': '#0050d8',
        'senior-blue-soft': '#e8f0ff',
        'deep-navy': '#0b1f3a',
        'sunny-orange': '#ff9b00',
        'vibrant-orange': '#ff9b00',
        'orange-soft': '#fff2dd',
        'cream': '#f8fafc',
        'ink': '#1a1a1a',
        'ink-soft': '#4a4f57',
        'ink-muted': '#6b7280',
        'line': '#e2e8f0',
      },
      fontFamily: {
        sans: ['Pretendard', 'Noto Sans KR', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 6px 24px rgba(11, 31, 58, 0.06)',
        card: '0 4px 16px rgba(15, 23, 42, 0.08)',
        cta: '0 12px 30px rgba(0, 98, 255, 0.22)',
      },
    },
  },
  plugins: [],
}
