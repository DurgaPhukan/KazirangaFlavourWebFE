import { useEffect, useState, useCallback } from 'react';
import { lightTheme, darkTheme } from '@/theme/colors';

export type ThemeMode = 'light' | 'dark' | 'system';

interface UseThemeReturn {
  theme: ThemeMode;
  isDark: boolean;
  colors: Record<string, string>;
  toggleTheme: () => void;
  setTheme: (theme: ThemeMode) => void;
}

/**
 * Custom hook for theme management
 * Provides theme switching functionality with localStorage persistence
 * Supports light, dark, and system preference modes
 */
export const useTheme = (): UseThemeReturn => {
  const [isDark, setIsDark] = useState(false);

  // Get theme from localStorage
  const getTheme = useCallback((): ThemeMode => {
    const savedTheme = localStorage.getItem('theme') as ThemeMode | null;
    if (savedTheme && ['light', 'dark', 'system'].includes(savedTheme)) {
      return savedTheme;
    }
    return 'system';
  }, []);

  // Update theme function - defined first to be available in effects
  const updateTheme = useCallback((mode: 'light' | 'dark') => {
    const isDarkMode = mode === 'dark';

    // Update DOM
    document.documentElement.setAttribute('data-theme', mode);

    // Update HTML class for Tailwind dark mode support
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }

    setIsDark(isDarkMode);
  }, []);

  // Initialize theme on mount
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    const savedTheme = getTheme();

    let modeToApply: 'light' | 'dark' = 'light';

    // Apply saved or system theme
    if (savedTheme === 'system') {
      const prefersDark = window.matchMedia(
        '(prefers-color-scheme: dark)'
      ).matches;
      modeToApply = prefersDark ? 'dark' : 'light';
    } else {
      modeToApply = savedTheme as 'light' | 'dark';
    }

    // eslint-disable-next-line react-hooks/set-state-in-effect
    updateTheme(modeToApply);
  }, [updateTheme, getTheme]);

  // Listen to system theme changes
  useEffect(() => {
    const theme = getTheme();
    if (theme !== 'system') return;

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    const handleChange = (e: MediaQueryListEvent) => {
      updateTheme(e.matches ? 'dark' : 'light');
    };

    // Modern browsers
    mediaQuery.addEventListener('change', handleChange);

    return () => {
      mediaQuery.removeEventListener('change', handleChange);
    };
  }, [getTheme, updateTheme]);

  const setTheme = useCallback((newTheme: ThemeMode) => {
    localStorage.setItem('theme', newTheme);

    if (newTheme === 'system') {
      const prefersDark = window.matchMedia(
        '(prefers-color-scheme: dark)'
      ).matches;
      updateTheme(prefersDark ? 'dark' : 'light');
    } else {
      updateTheme(newTheme);
    }
  }, [updateTheme]);

  const toggleTheme = useCallback(() => {
    const newTheme = isDark ? 'light' : 'dark';
    setTheme(newTheme);
  }, [isDark, setTheme]);

  const colors = isDark ? darkTheme.colors : lightTheme.colors;
  const theme = getTheme();

  return {
    theme,
    isDark,
    colors,
    toggleTheme,
    setTheme,
  };
};
