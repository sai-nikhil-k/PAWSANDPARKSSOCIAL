import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        terra: {
          // Primary — forest green
          primary:               '#4a7c59',
          'primary-container':   '#78a886',
          'primary-fixed':       '#c8e8d0',
          'primary-fixed-dim':   '#8ecf9e',
          'on-primary':          '#ffffff',
          'on-primary-container':'#d8f0de',

          // Secondary — warm taupe
          secondary:             '#6b6358',
          'secondary-container': '#f0e8db',
          'on-secondary':        '#ffffff',
          'on-secondary-container':'#5e5548',

          // Tertiary — warm amber
          tertiary:              '#705c30',
          'tertiary-container':  '#c4a66a',
          'tertiary-fixed':      '#f8e0a8',
          'on-tertiary':         '#ffffff',
          'on-tertiary-container':'#554020',

          // Surface hierarchy (warm cream stack)
          background:            '#faf6f0',
          surface:               '#faf6f0',
          'surface-dim':         '#dbd7cf',
          'surface-bright':      '#faf6f0',
          'surface-container-lowest': '#ffffff',
          'surface-container-low':    '#f5f1ea',
          'surface-container':        '#f0ece4',
          'surface-container-high':   '#eae6de',
          'surface-container-highest':'#e4e0d8',
          'surface-variant':     '#e4e0d8',
          'surface-tint':        '#4a7c59',

          // On-surface text
          'on-surface':          '#2e3230',
          'on-surface-variant':  '#4a4e4a',
          'on-background':       '#2e3230',

          // Utility
          outline:               '#74796e',
          'outline-variant':     '#c4c8bc',
          'inverse-surface':     '#2e3230',
          'inverse-on-surface':  '#f5f0e8',
          'inverse-primary':     '#8ecf9e',

          // Error
          error:                 '#b83230',
          'error-container':     '#ffdad8',
          'on-error':            '#ffffff',
          'on-error-container':  '#690005',
        },
      },
      fontFamily: {
        headline: ['Literata', 'Georgia', 'serif'],
        body:     ['Nunito Sans', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        terra: '12px',
      },
      boxShadow: {
        terra: '0 4px 20px rgba(46, 50, 48, 0.06)',
        'terra-md': '0 8px 32px rgba(46, 50, 48, 0.10)',
      },
      maxWidth: {
        shell: '1280px',
        content: '800px',
      },
      screens: {
        // Terra breakpoints (desktop-first design, responsive down)
        '2xl': '1536px',
        xl:    '1280px',
        lg:    '1024px',
        md:    '768px',
        sm:    '640px',
      },
      keyframes: {
        'slide-up': {
          '0%':   { transform: 'translateY(0.5rem)', opacity: '0' },
          '100%': { transform: 'translateY(0)',      opacity: '1' },
        },
      },
      animation: {
        'slide-up': 'slide-up 0.2s ease-out',
      },
    },
  },
  plugins: [],
}

export default config
