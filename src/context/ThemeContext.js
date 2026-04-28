import React, { createContext, useContext, useState, useEffect } from 'react';
import PropTypes from 'prop-types';

// createContext() makes a "global store" any component can read
const ThemeContext = createContext('dark');

// ThemeProvider WRAPS the whole app and shares the theme with every child
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('dark');

  // Apply the theme to <html> element so CSS variables switch
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () =>
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

ThemeProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

// Custom hook — shortcut so components don't need to import ThemeContext directly
export function useTheme() {
  return useContext(ThemeContext);
}

export default ThemeContext;