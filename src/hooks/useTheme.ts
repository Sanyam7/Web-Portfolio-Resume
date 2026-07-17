import { useContext } from 'react';
import { ThemeContext } from '@/context/theme-context';

/** Access the current theme and its setters. Must be used within <ThemeProvider>. */
export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
