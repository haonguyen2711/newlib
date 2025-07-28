// File: src/context/ThemeContext.js
import { createContext, useContext, useState } from 'react';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  
  const toggleTheme = () => setIsDarkMode(prev => !prev);

  const theme = {
    colors: {
      primary: '#4361ee',
      secondary: '#3f37c9',
      accent: '#4895ef',
      success: '#4cc9f0',
      danger: '#f72585',
      warning: '#f8961e',
      info: '#90e0ef',
      light: '#f8f9fa',
      dark: '#212529',
      background: isDarkMode ? '#121212' : '#ffffff',
      card: isDarkMode ? '#1e1e1e' : '#ffffff',
      text: isDarkMode ? '#ffffff' : '#000000',
      textSecondary: isDarkMode ? '#b0b0b0' : '#6c757d',
      border: isDarkMode ? '#333333' : '#e0e0e0',
    },
    spacing: {
      xs: 4,
      sm: 8,
      md: 16,
      lg: 24,
      xl: 32,
    },
    fontSize: {
      small: 12,
      medium: 14,
      large: 16,
      xlarge: 18,
      xxlarge: 20,
    },
    isDarkMode,
    toggleTheme,
  };

  return (
    <ThemeContext.Provider value={theme}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);