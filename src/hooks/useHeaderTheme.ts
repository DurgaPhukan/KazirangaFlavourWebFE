import { useThemeContext } from '@/components/common/ThemeProvider';
import { lightTheme, darkTheme } from '@/theme/colors';

export const useHeaderTheme = () => {
  const { theme } = useThemeContext();
  const currentTheme = theme === 'dark' ? darkTheme : lightTheme;

  return {
    bg: currentTheme.colors['header-bg'],
    border: currentTheme.colors['header-border'],
    text: currentTheme.colors['header-text'],
    textSecondary: currentTheme.colors['header-text-secondary'],
    iconBg: currentTheme.colors['header-icon-bg'],
  };
};
