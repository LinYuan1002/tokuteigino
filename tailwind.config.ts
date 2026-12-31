import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        blueprint: {
          50: '#eff6ff',
          100: '#dbeafe',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
          950: '#0b1220',
        },
        cad: {
          navy: '#0b1220',
          surface: '#111b2e',
          elevated: '#17233a',
          border: '#1e2f4d',
        },
        safety: {
          50: '#fffbeb',
          100: '#fef3c7',
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
          700: '#b45309',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'var(--font-noto-sans-jp)', 'system-ui', 'sans-serif'],
        jp: ['var(--font-noto-sans-jp)', 'var(--font-inter)', 'sans-serif'],
      },
      boxShadow: {
        'cad-glow': '0 0 0 1px rgba(59, 130, 246, 0.2), 0 12px 32px -12px rgba(29, 78, 216, 0.25)',
        'glass-light': '0 1px 2px rgba(15, 23, 42, 0.04), 0 8px 24px -12px rgba(15, 23, 42, 0.08)',
        'glass-dark': '0 1px 2px rgba(0, 0, 0, 0.3), 0 12px 32px -12px rgba(0, 0, 0, 0.55)',
      },
    },
  },
  plugins: [],
};

export default config;
