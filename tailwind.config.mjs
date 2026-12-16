import typography from '@tailwindcss/typography'
import tailwindcssAnimate from 'tailwindcss-animate'

/** @type {import('tailwindcss').Config} */
const config = {
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  plugins: [tailwindcssAnimate, typography],
  prefix: '',
  safelist: [
    'lg:col-span-4',
    'lg:col-span-6',
    'lg:col-span-8',
    'lg:col-span-12',
    'border-border',
    'bg-card',
    'border-error',
    'bg-error/30',
    'border-success',
    'bg-success/30',
    'border-warning',
    'bg-warning/30',
  ],
  theme: {
    container: {
      center: true,
      padding: {
        '2xl': '2rem',
        DEFAULT: '1rem',
        lg: '2rem',
        md: '2rem',
        sm: '1rem',
        xl: '2rem',
      },
      screens: {
        '2xl': '86rem',
        lg: '64rem',
        md: '48rem',
        sm: '40rem',
        xl: '80rem',
      },
    },
    extend: {
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        reveal: 'reveal 640ms cubic-bezier(.16,1,.3,1) both',
        'reveal-left': 'reveal-left 720ms cubic-bezier(.16,1,.3,1) both',
        'reveal-right': 'reveal-right 720ms cubic-bezier(.16,1,.3,1) both',
        pop: 'pop 560ms cubic-bezier(.16,1,.3,1) both',
        'menu-in': 'menu-in 200ms cubic-bezier(.16,1,.3,1) both',
        'hero-zoom': 'hero-zoom 14s ease-out both',
        draw: 'draw 900ms 150ms cubic-bezier(.65,0,.35,1) both',
        shimmer: 'shimmer 1.2s ease-in-out infinite',
      },
      // 4px for cards, inputs, buttons. 2px for badges. 999px for avatars only.
      borderRadius: {
        DEFAULT: 'var(--radius)',
        lg: 'var(--radius)',
        md: 'var(--radius)',
        sm: '2px',
        avatar: '999px',
      },
      transitionDuration: {
        micro: '120ms',
        state: '200ms',
        entry: '320ms',
        image: '400ms',
      },
      transitionTimingFunction: {
        enter: 'cubic-bezier(.2,0,0,1)',
        exit: 'ease-out',
      },
      // Pair with font-display / font-sans. Labels also take `uppercase`.
      fontSize: {
        'display-xl': [
          'clamp(2.75rem, 6vw, 4.5rem)',
          { lineHeight: '1.056', letterSpacing: '-0.02em', fontWeight: '700' },
        ],
        'display-lg': [
          'clamp(2.25rem, 4.5vw, 3.5rem)',
          { lineHeight: '1.071', letterSpacing: '-0.015em', fontWeight: '700' },
        ],
        'display-md': [
          '2.5rem',
          { lineHeight: '2.875rem', letterSpacing: '-0.01em', fontWeight: '700' },
        ],
        'display-sm': ['2rem', { lineHeight: '2.375rem', letterSpacing: '0', fontWeight: '700' }],
        heading: ['1.5rem', { lineHeight: '2rem', letterSpacing: '0', fontWeight: '600' }],
        subheading: ['1.25rem', { lineHeight: '1.75rem', letterSpacing: '0', fontWeight: '600' }],
        'body-lg': ['1.125rem', { lineHeight: '1.875rem', fontWeight: '400' }],
        body: ['1rem', { lineHeight: '1.625rem', fontWeight: '400' }],
        'body-sm': ['0.875rem', { lineHeight: '1.375rem', fontWeight: '400' }],
        label: ['0.75rem', { lineHeight: '1rem', letterSpacing: '0.08em', fontWeight: '600' }],
      },
      maxWidth: {
        measure: '68ch',
        display: '20ch',
      },
      colors: {
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        background: 'hsl(var(--background))',
        border: 'hsl(var(--border))',
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        foreground: 'hsl(var(--foreground))',
        input: 'hsl(var(--input))',
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        ring: 'hsl(var(--ring))',
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        signal: {
          DEFAULT: 'hsl(var(--signal))',
          foreground: 'hsl(var(--signal-foreground))',
        },
        success: 'hsl(var(--success))',
        error: 'hsl(var(--error))',
        warning: 'hsl(var(--warning))',
      },
      fontFamily: {
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-geist-mono)'],
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        reveal: {
          from: { opacity: '0', transform: 'translateY(16px)' },
          to: { opacity: '1', transform: 'none' },
        },
        'reveal-left': {
          from: { opacity: '0', transform: 'translateX(-20px)' },
          to: { opacity: '1', transform: 'none' },
        },
        'reveal-right': {
          from: { opacity: '0', transform: 'translateX(20px)' },
          to: { opacity: '1', transform: 'none' },
        },
        pop: {
          from: { opacity: '0', transform: 'translateY(24px) scale(0.97)' },
          to: { opacity: '1', transform: 'none' },
        },
        'menu-in': {
          from: { opacity: '0', transform: 'translateY(-8px)' },
          to: { opacity: '1', transform: 'none' },
        },
        'hero-zoom': {
          from: { transform: 'scale(1.05)' },
          to: { transform: 'scale(1)' },
        },
        draw: {
          from: { strokeDashoffset: '1' },
          to: { strokeDashoffset: '0' },
        },
        shimmer: {
          '0%': { opacity: '1' },
          '50%': { opacity: '0.5' },
          '100%': { opacity: '1' },
        },
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
      },
      typography: () => ({
        DEFAULT: {
          css: [
            {
              '--tw-prose-body': 'hsl(var(--foreground))',
              '--tw-prose-headings': 'hsl(var(--foreground))',
              maxWidth: '68ch',
              h1: {
                fontFamily: 'var(--font-display), system-ui, sans-serif',
                fontWeight: '700',
                letterSpacing: '-0.01em',
                marginBottom: '0',
                marginTop: '0',
              },
              h2: {
                fontFamily: 'var(--font-display), system-ui, sans-serif',
                fontWeight: '700',
                letterSpacing: '-0.01em',
                marginTop: '0',
                marginBottom: '0',
              },
              h3: {
                fontFamily: 'var(--font-display), system-ui, sans-serif',
                fontWeight: '700',
                letterSpacing: '-0.01em',
                marginTop: '0',
                marginBottom: '0',
              },
              h4: { fontWeight: '600', marginTop: '0', marginBottom: '0' },
              h5: { fontWeight: '600', marginTop: '0', marginBottom: '0' },
              h6: { fontWeight: '600', marginTop: '0', marginBottom: '0' },
              p: {
                marginBottom: '0',
                marginTop: '0',
              },
              'p + p': { marginTop: '0.75rem' },
              ':is(h1, h2, h3) + p': { marginTop: '1rem' },
            },
          ],
        },
        base: {
          css: [
            {
              h1: { fontSize: '2.25rem', lineHeight: '1.07', marginTop: '0' },
              h2: { fontSize: '2rem', lineHeight: '1.19', marginTop: '0' },
              h3: { fontSize: '1.5rem', lineHeight: '1.33' },
            },
          ],
        },
        md: {
          css: [
            {
              h1: { fontSize: '3.5rem', lineHeight: '1.07' },
              h2: { fontSize: '2.5rem', lineHeight: '1.15' },
              h3: { fontSize: '2rem', lineHeight: '1.19' },
            },
          ],
        },
      }),
    },
  },
}

export default config
