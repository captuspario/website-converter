const colors = require('./design-system/tokens/colors.json');
const typography = require('./design-system/tokens/typography.json');
const spacing = require('./design-system/tokens/spacing.json');

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './platform/**/*.{html,js,ts,jsx,tsx,md}',
    './components/**/*.{html,js,ts,jsx,tsx}',
    './layouts/**/*.{html,js,ts,jsx,tsx}',
    './agents/**/*.{html,js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        primary: colors.colors.primary,
        accent: colors.colors.accent,
        neutral: colors.colors.neutral,
        semantic: colors.colors.semantic
      },
      fontFamily: {
        sans: [typography.fonts.primary.family, ...typography.fonts.primary.fallback.split(', ')],
        serif: [typography.fonts.secondary.family, ...typography.fonts.secondary.fallback.split(', ')],
        mono: [typography.fonts.mono.family, ...typography.fonts.mono.fallback.split(', ')]
      },
      fontSize: typography.fontSizes,
      fontWeight: typography.fontWeights,
      lineHeight: typography.lineHeights,
      letterSpacing: typography.letterSpacing,
      spacing: spacing.spacing,
      borderRadius: spacing.borderRadius,
      boxShadow: spacing.shadows,
      maxWidth: {
        'site': '1200px'
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite'
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' }
        }
      }
    }
  },
  plugins: [
    require('@tailwindcss/typography'),
    require('@tailwindcss/forms'),
    require('@tailwindcss/aspect-ratio')
  ]
};