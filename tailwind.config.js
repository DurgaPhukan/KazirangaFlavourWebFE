/** @type {import('tailwindcss').Config} */
import { colorPalette, lightTheme, darkTheme } from './src/theme/colors.ts';

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'selector',
  theme: {
    extend: {
      colors: {
        // Primary Colors
        primary: {
          50: colorPalette.primary[50],
          100: colorPalette.primary[100],
          200: colorPalette.primary[200],
          300: colorPalette.primary[300],
          400: colorPalette.primary[400],
          500: colorPalette.primary[500],
          600: colorPalette.primary[600],
          700: colorPalette.primary[700],
          800: colorPalette.primary[800],
          900: colorPalette.primary[900],
        },

        // Neutral Colors
        neutral: {
          50: colorPalette.neutral[50],
          100: colorPalette.neutral[100],
          150: colorPalette.neutral[150],
          200: colorPalette.neutral[200],
          300: colorPalette.neutral[300],
          400: colorPalette.neutral[400],
          500: colorPalette.neutral[500],
          600: colorPalette.neutral[600],
          700: colorPalette.neutral[700],
          800: colorPalette.neutral[800],
          900: colorPalette.neutral[900],
        },

        // Secondary Text Colors - Dark in light mode, Light in dark mode
        'secondary-text': {
          50: colorPalette['secondary-text'][50],
          100: colorPalette['secondary-text'][100],
          200: colorPalette['secondary-text'][200],
          300: colorPalette['secondary-text'][300],
          400: colorPalette['secondary-text'][400],
          500: colorPalette['secondary-text'][500],
          600: colorPalette['secondary-text'][600],
          700: colorPalette['secondary-text'][700],
          800: colorPalette['secondary-text'][800],
          900: colorPalette['secondary-text'][900],
        },

        // Semantic Colors
        success: colorPalette.semantic.success,
        warning: colorPalette.semantic.warning,
        error: colorPalette.semantic.error,
        info: colorPalette.semantic.info,

        // Accent Colors
        'accent-gold': colorPalette.accent.gold,

        // Light Mode - VERY LIGHT BACKGROUNDS & VERY DARK TEXT
        surface: lightTheme.colors.surface,
        background: lightTheme.colors.background,
        'background-secondary': lightTheme.colors['background-secondary'],
        'background-tertiary': lightTheme.colors['background-tertiary'],
        'on-primary': lightTheme.colors['on-primary'],
        'on-surface': lightTheme.colors['on-surface'],
        'on-secondary': lightTheme.colors['on-secondary'],
        border: lightTheme.colors.border,
        secondary: lightTheme.colors.secondary,
        'secondary-light': lightTheme.colors['secondary-light'],
        'secondary-dark': lightTheme.colors['secondary-dark'],
        'text-secondary': lightTheme.colors['text-secondary'],
        'text-tertiary': lightTheme.colors['text-tertiary'],
        'secondary-text-800': lightTheme.colors['secondary-text-800'],
        'secondary-text-700': lightTheme.colors['secondary-text-700'],

        // Dark Mode - VERY DARK BACKGROUNDS & VERY LIGHT TEXT
        'dark-surface': darkTheme.colors.surface,
        'dark-surface-light': darkTheme.colors['surface-light'],
        'dark-background': darkTheme.colors.background,
        'dark-background-secondary': darkTheme.colors['background-secondary'],
        'dark-background-tertiary': darkTheme.colors['background-tertiary'],
        'dark-text': darkTheme.colors.text,
        'dark-text-secondary': darkTheme.colors['text-secondary'],
        'dark-text-tertiary': darkTheme.colors['text-tertiary'],
        'dark-on-surface': darkTheme.colors['on-surface'],
        'dark-on-primary': darkTheme.colors['on-primary'],
        'dark-on-secondary': darkTheme.colors['on-secondary'],
        'dark-border': darkTheme.colors.border,
        'dark-secondary': darkTheme.colors.secondary,
        'dark-secondary-light': darkTheme.colors['secondary-light'],
        'dark-secondary-dark': darkTheme.colors['secondary-dark'],
        'dark-secondary-text-200': darkTheme.colors['secondary-text-200'],
        'dark-secondary-text-50': darkTheme.colors['secondary-text-50'],
      },

      textColor: {
        // Light mode
        primary: lightTheme.colors.primary,
        secondary: lightTheme.colors['text-secondary'],
        tertiary: lightTheme.colors['text-tertiary'],
        'on-primary': lightTheme.colors['on-primary'],
        'on-surface': lightTheme.colors['on-surface'],
        'on-secondary': lightTheme.colors['on-secondary'],
        'secondary-text-800': lightTheme.colors['secondary-text-800'],
        'secondary-text-700': lightTheme.colors['secondary-text-700'],
        // Dark mode
        'dark-primary': darkTheme.colors.primary,
        'dark-secondary': darkTheme.colors['text-secondary'],
        'dark-tertiary': darkTheme.colors['text-tertiary'],
        'dark-on-primary': darkTheme.colors['on-primary'],
        'dark-on-surface': darkTheme.colors['on-surface'],
        'dark-on-secondary': darkTheme.colors['on-secondary'],
        'dark-secondary-text-200': darkTheme.colors['secondary-text-200'],
        'dark-secondary-text-50': darkTheme.colors['secondary-text-50'],
      },

      backgroundColor: {
        // Light mode
        primary: lightTheme.colors.primary,
        surface: lightTheme.colors.surface,
        'surface-light': lightTheme.colors['surface-light'],
        'surface-dark': lightTheme.colors['surface-dark'],
        background: lightTheme.colors.background,
        'background-secondary': lightTheme.colors['background-secondary'],
        'background-tertiary': lightTheme.colors['background-tertiary'],
        // Dark mode
        'dark-primary': darkTheme.colors.primary,
        'dark-surface': darkTheme.colors.surface,
        'dark-surface-light': darkTheme.colors['surface-light'],
        'dark-surface-dark': darkTheme.colors['surface-dark'],
        'dark-background': darkTheme.colors.background,
        'dark-background-secondary': darkTheme.colors['background-secondary'],
        'dark-background-tertiary': darkTheme.colors['background-tertiary'],
      },

      borderColor: {
        primary: lightTheme.colors.primary,
        secondary: lightTheme.colors.border,
        'border-light': lightTheme.colors['border-light'],
        'dark-primary': darkTheme.colors.primary,
        'dark-secondary': darkTheme.colors.border,
        'dark-border-light': darkTheme.colors['border-light'],
      },

      boxShadow: {
        sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
        xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
        'primary-sm': `0 0 0 2px ${lightTheme.colors.primary}20`,
        'primary-md': `0 0 0 4px ${lightTheme.colors.primary}20`,
      },

      borderRadius: {
        sm: '0.25rem',
        md: '0.5rem',
        lg: '0.75rem',
        xl: '1rem',
        '2xl': '1.5rem',
      },

      fontFamily: {
        sans: [
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          '"Helvetica Neue"',
          'Arial',
          'sans-serif',
        ],
        mono: ['Monaco', 'Courier New', 'monospace'],
      },

      fontSize: {
        xs: ['0.75rem', '1rem'],
        sm: ['0.875rem', '1.25rem'],
        base: ['1rem', '1.5rem'],
        lg: ['1.125rem', '1.75rem'],
        xl: ['1.25rem', '1.75rem'],
        '2xl': ['1.5rem', '2rem'],
        '3xl': ['1.875rem', '2.25rem'],
        '4xl': ['2.25rem', '2.5rem'],
      },

      fontWeight: {
        light: '300',
        normal: '400',
        medium: '500',
        semibold: '600',
        bold: '700',
      },

      spacing: {
        xs: '0.25rem',
        sm: '0.5rem',
        md: '1rem',
        lg: '1.5rem',
        xl: '2rem',
        '2xl': '3rem',
        '3xl': '4rem',
        0: '0px',
        1: '0.25rem',
        2: '0.5rem',
        3: '0.75rem',
        4: '1rem',
        5: '1.25rem',
        6: '1.5rem',
        8: '2rem',
        10: '2.5rem',
        12: '3rem',
        16: '4rem',
        20: '5rem',
        24: '6rem',
        32: '8rem',
      },

      animation: {
        'fade-in': 'fadeIn 0.3s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'slide-down': 'slideDown 0.3s ease-out',
      },

      keyframes: {
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        slideUp: {
          from: {
            opacity: '0',
            transform: 'translateY(10px)',
          },
          to: {
            opacity: '1',
            transform: 'translateY(0)',
          },
        },
        slideDown: {
          from: {
            opacity: '0',
            transform: 'translateY(-10px)',
          },
          to: {
            opacity: '1',
            transform: 'translateY(0)',
          },
        },
      },

      transitionDuration: {
        fast: '150ms',
        base: '200ms',
        slow: '300ms',
      },

      zIndex: {
        hide: '-1',
        auto: 'auto',
        base: '0',
        dropdown: '1000',
        sticky: '1020',
        fixed: '1030',
        'modal-backdrop': '1040',
        modal: '1050',
        popover: '1060',
        tooltip: '1070',
      },

      screens: {
        xs: '320px',
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1280px',
        '2xl': '1536px',
      },
    },
  },
  plugins: [
    // Add custom utilities for theme
    ({ addBase, theme }) => {
      addBase({
        html: {
          colorScheme: 'light dark',
        },
        body: {
          '@apply bg-white dark:bg-slate-950 text-neutral-900 dark:text-gray-100 transition-colors duration-300':
            {},
        },
      });
    },
  ],
};
