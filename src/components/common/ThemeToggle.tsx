import React from 'react';
import { useThemeContext } from './ThemeProvider';
import { Moon, Sun } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ThemeToggleProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({
  size = 'md',
  className,
}) => {
  const { theme, toggleTheme } = useThemeContext();

  const sizeClasses = {
    sm: 'h-10 w-10',
    md: 'h-10 w-10',
    lg: 'h-12 w-12',
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      className={`${sizeClasses[size]} ${className || ''} rounded-full text-foreground hover:bg-muted`}
      aria-label="Toggle theme"
    >
      {theme === 'light' ? (
        <Moon className="h-5 w-5" />
      ) : (
        <Sun className="h-5 w-5" />
      )}
    </Button>
  );
};

export default ThemeToggle;
