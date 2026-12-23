import type { Config } from 'tailwindcss'
import typography from '@tailwindcss/typography'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    container: { center: true, padding: { DEFAULT: '1rem', sm: '1.5rem', lg: '2rem' }, screens: { '2xl': '1200px' } },
    extend: {
      colors: {
        navy: '#0B1428',
        slate2: '#172B4D',
        surface: { DEFAULT: '#FFFFFF', tint: '#F8FAFC' },
        border: '#E2E8F0',
        muted: { DEFAULT: '#475569', dark: '#CBD5E1' },
        brand: { DEFAULT: '#2563EB', dark: '#1D4ED8' },
        cyan2: '#22D3EE',
        success: '#059669',
        warning: '#D97706',
        danger: '#DC2626',
        whatsapp: '#15803D',
      },
      fontFamily: { sans: ['"Inter Variable"', 'Inter', 'system-ui', 'sans-serif'] },
      boxShadow: {
        card: '0 1px 2px rgb(11 20 40 / 0.06), 0 8px 24px -12px rgb(11 20 40 / 0.18)',
        bar: '0 -6px 20px rgb(11 20 40 / 0.12)',
      },
    },
  },
  plugins: [typography],
} satisfies Config
