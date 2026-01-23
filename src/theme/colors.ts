/**
 * Color Palette for Kaziranga Flavours
 * Elegant, aesthetic color scheme with proper contrast in light and dark modes
 */

export const colorPalette = {
  // Primary Colors - Elegant Teal/Blue
  primary: {
    50: '#f0f7fb',
    100: '#d0e8f2',
    200: '#a1d2e5',
    300: '#72bcd8',
    400: '#4a7a99',
    500: '#285570', // Primary main
    600: '#1f4155',
    700: '#1a3a52',
    800: '#0f2230',
    900: '#0a1620',
  },

  // Neutral Colors - Warm, elegant grays
  neutral: {
    50: '#faf9f8',   // Very light (light mode bg)
    100: '#f5f3f1',
    150: '#f0ebe5',
    200: '#e8e3db',
    300: '#ddd5cc',
    400: '#c9bfb3',
    500: '#a09693',
    600: '#7a7168',
    700: '#5a5249',
    800: '#3a3530',
    900: '#1a1715', // Very dark (dark mode text)
  },

  // Secondary Text Colors - scales from dark (light mode) to light (dark mode)
  'secondary-text': {
    50: '#f5f5f0',   // Very light (dark mode - almost white)
    100: '#e8e3d8',
    200: '#d1cbbf',
    300: '#b8b0a0',
    400: '#9f9788',
    500: '#857d72',
    600: '#6b6359',
    700: '#5a5249',  // Medium (both modes)
    800: '#3a3530',  // Dark (light mode)
    900: '#1a1715',  // Very dark (light mode - almost black)
  },

  // Accent Colors
  accent: {
    gold: '#d4af37',
    'gold-light': '#f5d97a',
    'gold-dark': '#b8942d',
  },

  // Semantic Colors
  semantic: {
    success: '#16a34a',
    'success-dark': '#4ade80',
    warning: '#ea580c',
    'warning-dark': '#fb923c',
    error: '#dc2626',
    'error-dark': '#f87171',
    info: '#0284c7',
    'info-dark': '#38bdf8',
  },
} as const;

/**
 * Light Mode Theme - Light backgrounds, dark text
 */
export const lightTheme = {
  colors: {
    // Primary
    primary: colorPalette.primary[500],        // #285570
    'primary-light': colorPalette.primary[400], // #4a7a99
    'primary-dark': colorPalette.primary[700],  // #1a3a52
    'on-primary': '#ffffff',                   // White text on primary

    // Secondary (Gold)
    secondary: colorPalette.accent.gold,       // #d4af37
    'secondary-light': colorPalette.accent['gold-light'], // #f5d97a
    'secondary-dark': colorPalette.accent['gold-dark'],   // #b8942d
    'on-secondary': '#1a1715',                 // Very dark text on gold

    // Backgrounds - VERY LIGHT
    background: colorPalette.neutral[50],      // #faf9f8 (almost white)
    'background-secondary': colorPalette.neutral[100], // #f5f3f1
    'background-tertiary': colorPalette.neutral[150],  // #f0ebe5

    // Surface
    surface: '#ffffff',                        // Pure white
    'surface-light': colorPalette.neutral[50], // #faf9f8
    'surface-dark': colorPalette.neutral[100], // #f5f3f1

    // Text - VERY DARK
    text: colorPalette.neutral[900],           // #1a1715 (almost black)
    'text-secondary': colorPalette.neutral[700], // #5a5249
    'text-tertiary': colorPalette.neutral[600],  // #7a7168
    'on-surface': colorPalette.neutral[900],   // #1a1715

    // Secondary Text - Dark in light mode (for secondary information)
    'secondary-text-800': colorPalette['secondary-text'][800], // #3a3530
    'secondary-text-700': colorPalette['secondary-text'][700], // #5a5249

    // Borders
    border: colorPalette.neutral[200],         // #e8e3db (light)
    'border-light': colorPalette.neutral[150], // #f0ebe5

    // Semantic
    success: colorPalette.semantic.success,
    warning: colorPalette.semantic.warning,
    error: colorPalette.semantic.error,
    info: colorPalette.semantic.info,

    // Interactive
    hover: colorPalette.primary[50],           // Light blue hover
    active: colorPalette.primary[600],
    disabled: colorPalette.neutral[300],
  },
};

/**
 * Dark Mode Theme - Dark backgrounds, light text
 */
export const darkTheme = {
  colors: {
    // Primary (lighter for dark mode contrast)
    primary: colorPalette.primary[400],        // #4a7a99 (lighter)
    'primary-light': colorPalette.primary[300], // #72bcd8
    'primary-dark': colorPalette.primary[600],  // #1f4155
    'on-primary': '#ffffff',                   // White text on primary

    // Secondary (lighter gold for dark mode)
    secondary: colorPalette.accent['gold-light'], // #f5d97a (lighter)
    'secondary-light': '#fce3a0',
    'secondary-dark': colorPalette.accent.gold,   // #d4af37
    'on-secondary': colorPalette.neutral[900],  // Dark text on light gold

    // Backgrounds - VERY DARK
    background: '#0f0f0f',                     // Almost black
    'background-secondary': '#1a1a1a',
    'background-tertiary': '#242424',

    // Surface - Dark
    surface: '#1a1a1a',                        // Very dark
    'surface-light': '#242424',
    'surface-dark': '#0f0f0f',

    // Text - VERY LIGHT
    text: '#f5f5f5',                           // Almost white
    'text-secondary': '#d1d5db',               // Light gray
    'text-tertiary': '#a0aec0',                // Medium gray
    'on-surface': '#f5f5f5',                   // Light text

    // Secondary Text - Light in dark mode (for secondary information)
    'secondary-text-200': colorPalette['secondary-text'][200], // #d1cbbf
    'secondary-text-50': colorPalette['secondary-text'][50],   // #f5f5f0

    // Borders - Dark but visible
    border: '#333333',                         // Dark gray
    'border-light': '#404040',                 // Slightly lighter

    // Semantic
    success: colorPalette.semantic['success-dark'],
    warning: colorPalette.semantic['warning-dark'],
    error: colorPalette.semantic['error-dark'],
    info: colorPalette.semantic['info-dark'],

    // Interactive
    hover: 'rgba(74, 122, 153, 0.15)',
    active: colorPalette.primary[300],
    disabled: '#404040',
  },
};

export type ColorKey = keyof typeof lightTheme.colors;
export type Theme = typeof lightTheme;
