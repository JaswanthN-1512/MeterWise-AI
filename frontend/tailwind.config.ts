import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#0B1120',
        surface: {
          DEFAULT: '#111827',
          elevated: '#1F2937',
        },
        accent: {
          DEFAULT: '#3B82F6',
          hover: '#2563EB',
          cyan: '#06B6D4',
        },
        savings: {
          DEFAULT: '#10B981',
          muted: '#059669',
        },
        ink: {
          primary: '#F9FAFB',
          secondary: '#94A3B8',
        },
        line: '#334155',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
    },
  },
  plugins: [],
} satisfies Config;
