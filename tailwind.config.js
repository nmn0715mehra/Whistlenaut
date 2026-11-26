/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: '#F8F2E7',
        sand: {
          DEFAULT: '#F8F2E7',
          light: '#FBF7F0',
          dark: '#EFE7D8',
        },
        surface: {
          DEFAULT: '#FFFDF8',
        },
        navy: {
          DEFAULT: '#17305B',
          hover: '#0E2140',
          light: '#1F3D70',
          tint: '#22427A',
          line: '#34548A',
        },
        muted: {
          DEFAULT: '#4A5E7A',
          light: '#C3CFE0',
          dark: '#35455E',
        },
        sage: {
          DEFAULT: '#8CC3A3',
          dark: '#2F6B50',
          tint: '#E3F1E7',
          soft: '#A7D5BA',
        },
        line: {
          DEFAULT: '#E6DCC6',
        },
      },
      fontFamily: {
        serif: ['var(--font-serif)', '"Source Serif 4"', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'btn': '0 12px 24px -14px #17305B',
        'card': '0 4px 16px -6px rgba(23, 48, 91, 0.08)',
        'lift': '0 26px 40px -30px #17305B',
        'mock': '0 34px 60px -30px rgba(23, 48, 91, 0.55)',
        'wa': '0 14px 28px -12px #17305B',
      },
      borderRadius: {
        'card': '22px',
        'mock': '26px',
        'band': '30px',
        'pill': '9999px',
      },
    },
  },
  plugins: [],
}
