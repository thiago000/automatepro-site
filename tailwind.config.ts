// tailwind.config.ts
import type { Config } from 'tailwindcss'
import forms from '@tailwindcss/forms'
import typography from '@tailwindcss/typography'

const config: Config = {
  content: [
    './index.html',
    './src/**/*.{ts,tsx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {

      // ─── BRAND COLORS ─────────────────────────────────────────────────────
      colors: {
        // Navy family — primary backgrounds, structure
        navy: {
          950: '#050C18',   // deepest bg, overlays
          900: '#0A1628',   // main page background
          800: '#0F2040',   // section alternates, card bg
          700: '#1A2E50',   // elevated cards
          600: '#1E3A5F',   // borders, dividers, subtle bg
          500: '#2A4A75',   // hover states on dark elements
          400: '#3D618F',   // secondary text on dark
          300: '#5A7FA8',   // disabled elements
        },

        // Gold / Amber — primary accent, CTAs, highlights
        gold: {
          50:  '#FDF8EC',
          100: '#FAF0CF',
          200: '#F5E099',
          300: '#F0C060',   // gold light — hover CTAs
          400: '#E8A830',
          500: '#D4A843',   // gold primary — main CTAs, badges
          600: '#B8882E',
          700: '#8F6520',
          800: '#664814',
          900: '#3D2A0A',
        },

        // Slate — neutral text and surfaces
        slate: {
          50:  '#F8F9FC',   // off-white page bg
          100: '#F1F5F9',
          200: '#E2E8F0',
          300: '#CBD5E1',
          400: '#94A3B8',   // secondary text
          500: '#64748B',   // body text support
          600: '#475569',
          700: '#334155',   // body text primary
          800: '#1E293B',   // headings on light
          900: '#0F172A',
        },

        // Accent family
        sky: {
          400: '#38BDF8',
          500: '#0EA5E9',   // tech accent, link hover
          600: '#0284C7',
        },
        emerald: {
          400: '#34D399',
          500: '#10B981',   // IA Aplicada badge, success
          600: '#059669',
        },
        amber: {
          400: '#FBBF24',
          500: '#F59E0B',   // Automação badge, warning
          600: '#D97706',
        },
        rose: {
          500: '#F43F5E',   // error, destructive
          600: '#E11D48',
        },

        // Semantic aliases (easier to read in components)
        brand: {
          bg:       '#0A1628',  // navy-900
          surface:  '#0F2040',  // navy-800
          border:   '#1E3A5F',  // navy-600
          accent:   '#D4A843',  // gold-500
          'accent-light': '#F0C060',  // gold-300
          text:     '#F8F9FC',  // slate-50
          'text-muted': '#94A3B8',    // slate-400
          'text-body':  '#CBD5E1',    // slate-300
        },
      },

      // ─── TYPOGRAPHY ───────────────────────────────────────────────────────
      fontFamily: {
        sans:    ['Sora', 'system-ui', 'sans-serif'],
        display: ['Sora', 'system-ui', 'sans-serif'],
        mono:    ['JetBrains Mono', 'Fira Code', 'Courier New', 'monospace'],
      },

      fontSize: {
        '2xs': ['0.625rem', { lineHeight: '1rem' }],      // 10px
        'xs':  ['0.75rem',  { lineHeight: '1.125rem' }],  // 12px
        'sm':  ['0.875rem', { lineHeight: '1.375rem' }],  // 14px
        'base':['1rem',     { lineHeight: '1.625rem' }],  // 16px
        'lg':  ['1.125rem', { lineHeight: '1.75rem' }],   // 18px
        'xl':  ['1.25rem',  { lineHeight: '1.875rem' }],  // 20px
        '2xl': ['1.5rem',   { lineHeight: '2rem' }],      // 24px
        '3xl': ['1.875rem', { lineHeight: '2.375rem' }],  // 30px
        '4xl': ['2.25rem',  { lineHeight: '2.75rem' }],   // 36px
        '5xl': ['3rem',     { lineHeight: '1.1' }],       // 48px
        '6xl': ['3.75rem',  { lineHeight: '1.05' }],      // 60px
        '7xl': ['4.5rem',   { lineHeight: '1' }],         // 72px
      },

      fontWeight: {
        thin:       '100',
        light:      '300',
        normal:     '400',
        medium:     '500',
        semibold:   '600',
        bold:       '700',
        extrabold:  '800',
        black:      '900',
      },

      // ─── SPACING ──────────────────────────────────────────────────────────
      spacing: {
        '4.5':  '1.125rem',
        '13':   '3.25rem',
        '15':   '3.75rem',
        '18':   '4.5rem',
        '22':   '5.5rem',
        '26':   '6.5rem',
        '30':   '7.5rem',
        '34':   '8.5rem',
        '88':   '22rem',
        '92':   '23rem',
        '100':  '25rem',
        '112':  '28rem',
        '128':  '32rem',
      },

      // ─── BORDER RADIUS ────────────────────────────────────────────────────
      borderRadius: {
        'xs':   '2px',
        'sm':   '4px',
        DEFAULT:'6px',
        'md':   '8px',
        'lg':   '12px',
        'xl':   '16px',
        '2xl':  '20px',
        '3xl':  '24px',
        '4xl':  '32px',
        'full': '9999px',
      },

      // ─── BOX SHADOWS ──────────────────────────────────────────────────────
      boxShadow: {
        // Dark cards (on navy bg)
        'card':       '0 2px 16px rgba(5, 12, 24, 0.40)',
        'card-md':    '0 4px 24px rgba(5, 12, 24, 0.50)',
        'card-hover': '0 8px 40px rgba(5, 12, 24, 0.65)',

        // Gold glows — for CTAs and accent elements
        'gold-sm':    '0 0 12px rgba(212, 168, 67, 0.25)',
        'gold':       '0 0 24px rgba(212, 168, 67, 0.35)',
        'gold-lg':    '0 0 48px rgba(212, 168, 67, 0.45)',
        'gold-glow':  '0 4px 32px rgba(212, 168, 67, 0.50)',

        // Sky/teal accents
        'sky':        '0 0 20px rgba(14, 165, 233, 0.30)',
        'sky-lg':     '0 0 40px rgba(14, 165, 233, 0.40)',

        // Light surface (for elements on white/light bg)
        'surface':    '0 1px 8px rgba(15, 23, 42, 0.08)',
        'surface-md': '0 4px 20px rgba(15, 23, 42, 0.12)',
        'surface-lg': '0 8px 40px rgba(15, 23, 42, 0.16)',

        // Inset effects
        'inner-gold': 'inset 0 1px 0 rgba(212, 168, 67, 0.20)',
        'inner-dark': 'inset 0 1px 0 rgba(255, 255, 255, 0.05)',
      },

      // ─── ANIMATIONS ───────────────────────────────────────────────────────
      keyframes: {
        'fade-in': {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'fade-up': {
          '0%':   { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-down': {
          '0%':   { opacity: '0', transform: 'translateY(-12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-in-right': {
          '0%':   { opacity: '0', transform: 'translateX(20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        'scale-in': {
          '0%':   { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        'shimmer': {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'pulse-gold': {
          '0%, 100%': { boxShadow: '0 0 12px rgba(212, 168, 67, 0.25)' },
          '50%':       { boxShadow: '0 0 28px rgba(212, 168, 67, 0.55)' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':       { transform: 'translateY(-8px)' },
        },
        'spin-slow': {
          '0%':   { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        'typing-cursor': {
          '0%, 100%': { opacity: '1' },
          '50%':       { opacity: '0' },
        },
        'counter-up': {
          '0%':   { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },

      animation: {
        'fade-in':        'fade-in 0.4s ease-out both',
        'fade-up':        'fade-up 0.5s ease-out both',
        'fade-up-slow':   'fade-up 0.7s ease-out both',
        'fade-down':      'fade-down 0.4s ease-out both',
        'slide-in-right': 'slide-in-right 0.4s ease-out both',
        'scale-in':       'scale-in 0.3s ease-out both',
        'shimmer':        'shimmer 2.5s linear infinite',
        'pulse-gold':     'pulse-gold 2.5s ease-in-out infinite',
        'float':          'float 4s ease-in-out infinite',
        'spin-slow':      'spin-slow 12s linear infinite',
        'typing-cursor':  'typing-cursor 1s step-end infinite',
        'counter-up':     'counter-up 0.5s ease-out both',
      },

      transitionDuration: {
        '0':    '0ms',
        '150':  '150ms',
        '250':  '250ms',
        '350':  '350ms',
        '400':  '400ms',
        '600':  '600ms',
        '800':  '800ms',
        '1000': '1000ms',
      },

      transitionTimingFunction: {
        'bounce-out': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
        'smooth':     'cubic-bezier(0.4, 0, 0.2, 1)',
        'in-expo':    'cubic-bezier(0.95, 0.05, 0.795, 0.035)',
        'out-expo':   'cubic-bezier(0.19, 1, 0.22, 1)',
      },

      // ─── BACKGROUNDS ──────────────────────────────────────────────────────
      backgroundImage: {
        // Brand gradients
        'gradient-navy':       'linear-gradient(135deg, #050C18 0%, #0A1628 50%, #0F2040 100%)',
        'gradient-navy-soft':  'linear-gradient(180deg, #0A1628 0%, #0F2040 100%)',
        'gradient-gold':       'linear-gradient(135deg, #D4A843 0%, #F0C060 100%)',
        'gradient-gold-warm':  'linear-gradient(135deg, #B8882E 0%, #E8A830 50%, #F0C060 100%)',
        'gradient-hero':       'linear-gradient(135deg, #050C18 0%, #0A1628 60%, #1A2E50 100%)',

        // Text gradients (use with bg-clip-text)
        'gradient-text-gold':  'linear-gradient(135deg, #D4A843 0%, #F0C060 50%, #D4A843 100%)',
        'gradient-text-sky':   'linear-gradient(135deg, #0EA5E9 0%, #38BDF8 100%)',
        'gradient-text-brand': 'linear-gradient(135deg, #F8F9FC 0%, #94A3B8 100%)',

        // Mesh / noise textures
        'noise':               "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E\")",

        // Shimmer (for skeleton loading)
        'shimmer':             'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.06) 50%, transparent 100%)',
      },

      // ─── SCREENS ──────────────────────────────────────────────────────────
      screens: {
        'xs':  '480px',
        'sm':  '640px',
        'md':  '768px',
        'lg':  '1024px',
        'xl':  '1280px',
        '2xl': '1536px',
        '3xl': '1920px',
      },

      // ─── MAX WIDTHS ───────────────────────────────────────────────────────
      maxWidth: {
        'prose':    '65ch',
        'content':  '720px',
        'layout':   '1200px',
        'wide':     '1440px',
        'full':     '100%',
      },

      // ─── Z-INDEX ──────────────────────────────────────────────────────────
      zIndex: {
        'base':       '0',
        'raised':     '10',
        'dropdown':   '100',
        'sticky':     '200',
        'fixed':      '300',
        'overlay':    '400',
        'modal':      '500',
        'toast':      '600',
        'tooltip':    '700',
      },
    },
  },

  plugins: [
    forms({
      strategy: 'class',
    }),
    typography,
  ],
}

export default config
