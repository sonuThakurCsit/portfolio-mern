import { createContext, useContext, useEffect, useRef, useState } from 'react';

const ThemeContext = createContext(null);
const THEME_DURATION_MS = 500;

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('portfolio_theme');
    return saved === 'light' || saved === 'dark' ? saved : 'dark';
  });

  const timerRef = useRef(null);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('portfolio_theme', theme);
  }, [theme]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const applyThemeWithDuration = (nextTheme) => {
    const root = document.documentElement;
    root.classList.add('theme-transition');

    setTheme(nextTheme);

    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      root.classList.remove('theme-transition');
    }, THEME_DURATION_MS + 50);
  };

  const toggleTheme = () => {
    applyThemeWithDuration(theme === 'dark' ? 'light' : 'dark');
  };

  return (
    <ThemeContext.Provider
      value={{
        theme,
        setTheme: applyThemeWithDuration,
        toggleTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used inside ThemeProvider');
  }
  return ctx;
}