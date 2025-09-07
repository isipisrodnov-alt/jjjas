import React, { useEffect } from 'react';
import { useTheme } from './ThemeContext';

const GlobalStyles = () => {
  const { theme } = useTheme();

  useEffect(() => {
    document.body.style.backgroundColor = theme === 'light' ? '#f0a1e9ff' : '#410707ff';
    document.body.style.color = theme === 'light' ? '#222' : '#fff';
  }, [theme]);

  return null;
};

export default GlobalStyles;