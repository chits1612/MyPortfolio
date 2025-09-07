/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: [
    './pages/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
    './app/**/*.{js,jsx}',
    './src/**/*.{js,jsx}',
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "var(--color-border)", /* neutral-gray */
        input: "var(--color-input)", /* white */
        ring: "var(--color-ring)", /* professional-blue */
        background: "var(--color-background)", /* near-white */
        foreground: "var(--color-foreground)", /* rich-dark-slate */
        surface: "var(--color-surface)", /* subtle-card-background */
        primary: {
          DEFAULT: "var(--color-primary)", /* professional-blue */
          foreground: "var(--color-primary-foreground)", /* white */
        },
        secondary: {
          DEFAULT: "var(--color-secondary)", /* sophisticated-slate */
          foreground: "var(--color-secondary-foreground)", /* white */
        },
        destructive: {
          DEFAULT: "var(--color-destructive)", /* clear-red */
          foreground: "var(--color-destructive-foreground)", /* white */
        },
        muted: {
          DEFAULT: "var(--color-muted)", /* light-slate */
          foreground: "var(--color-muted-foreground)", /* sophisticated-slate */
        },
        accent: {
          DEFAULT: "var(--color-accent)", /* strategic-amber */
          foreground: "var(--color-accent-foreground)", /* rich-dark-slate */
        },
        popover: {
          DEFAULT: "var(--color-popover)", /* white */
          foreground: "var(--color-popover-foreground)", /* rich-dark-slate */
        },
        card: {
          DEFAULT: "var(--color-card)", /* white */
          foreground: "var(--color-card-foreground)", /* rich-dark-slate */
        },
        success: {
          DEFAULT: "var(--color-success)", /* professional-emerald */
          foreground: "var(--color-success-foreground)", /* white */
        },
        warning: {
          DEFAULT: "var(--color-warning)", /* strategic-amber */
          foreground: "var(--color-warning-foreground)", /* rich-dark-slate */
        },
        error: {
          DEFAULT: "var(--color-error)", /* clear-red */
          foreground: "var(--color-error-foreground)", /* white */
        },
        'text-primary': "var(--color-text-primary)", /* rich-dark-slate */
        'text-secondary': "var(--color-text-secondary)", /* sophisticated-slate */
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1rem' }],
        'sm': ['0.875rem', { lineHeight: '1.25rem' }],
        'base': ['1rem', { lineHeight: '1.5rem' }],
        'lg': ['1.125rem', { lineHeight: '1.75rem' }],
        'xl': ['1.25rem', { lineHeight: '1.75rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem' }],
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
        '5xl': ['3rem', { lineHeight: '1' }],
        '6xl': ['3.75rem', { lineHeight: '1' }],
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      boxShadow: {
        'subtle': 'var(--shadow-subtle)',
        'interactive': 'var(--shadow-interactive)',
      },
      animation: {
        "fade-in": "fadeIn var(--animation-normal) ease-out",
        "slide-up": "slideUp var(--animation-normal) ease-out",
        "scale-in": "scaleIn var(--animation-fast) ease-out",
        "shimmer": "shimmer 1.5s infinite",
      },
      transitionDuration: {
        'fast': 'var(--animation-fast)',
        'normal': 'var(--animation-normal)',
        'slow': 'var(--animation-slow)',
        'slower': 'var(--animation-slower)',
      },
      transitionTimingFunction: {
        'ease-out-custom': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      zIndex: {
        'header': '1000',
        'mobile-menu': '1001',
        'modal': '1002',
        'dropdown': '1003',
      },
    },
  },
  plugins: [
    require("tailwindcss-animate"),
  ],
}