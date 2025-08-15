import { ThemeMode } from '../contexts/ThemeContext';

export const getThemeColors = (theme: ThemeMode) => {
  if (theme === 'dark') {
    return {
      // Background colors
      background: '#1a1a1a',
      surface: '#333333',
      surfaceSecondary: '#444444',
      
      // Text colors
      text: '#ffffff',
      textSecondary: '#cccccc',
      textTertiary: '#999999',
      
      // Accent colors
      primary: '#007AFF',
      primaryLight: '#007AFF20',
      secondary: '#FF9500',
      success: '#4CAF50',
      error: '#F44336',
      warning: '#FF9800',
      
      // Border colors
      border: '#444444',
      borderLight: '#333333',
      
      // Overlay colors
      overlay: 'rgba(0, 0, 0, 0.5)',
      
      // Switch colors
      switchTrack: { false: '#444444', true: '#007AFF' },
      switchThumb: { false: '#cccccc', true: '#ffffff' },
    };
  } else {
    return {
      // Background colors
      background: '#ffffff',
      surface: '#f8f9fa',
      surfaceSecondary: '#e9ecef',
      
      // Text colors
      text: '#000000',
      textSecondary: '#495057',
      textTertiary: '#6c757d',
      
      // Accent colors
      primary: '#007AFF',
      primaryLight: '#007AFF10',
      secondary: '#FF9500',
      success: '#28a745',
      error: '#dc3545',
      warning: '#ffc107',
      
      // Border colors
      border: '#dee2e6',
      borderLight: '#e9ecef',
      
      // Overlay colors
      overlay: 'rgba(0, 0, 0, 0.3)',
      
      // Switch colors
      switchTrack: { false: '#e9ecef', true: '#007AFF' },
      switchThumb: { false: '#ffffff', true: '#ffffff' },
    };
  }
};

export const getThemeStyles = (theme: ThemeMode) => {
  const colors = getThemeColors(theme);
  
  return {
    container: {
      backgroundColor: colors.background,
    },
    content: {
      backgroundColor: colors.background,
    },
    surface: {
      backgroundColor: colors.surface,
    },
    surfaceSecondary: {
      backgroundColor: colors.surfaceSecondary,
    },
    text: {
      color: colors.text,
    },
    textSecondary: {
      color: colors.textSecondary,
    },
    textTertiary: {
      color: colors.textTertiary,
    },
    border: {
      borderColor: colors.border,
    },
    borderLight: {
      borderColor: colors.borderLight,
    },
  };
};
