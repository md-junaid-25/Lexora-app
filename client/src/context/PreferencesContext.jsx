import { createContext, useContext, useEffect, useState, useCallback } from 'react';

const PreferencesContext = createContext(null);

const STORAGE_KEY = 'lexora_preferences';

const defaults = {
  theme: 'light', // 'light' | 'dark'
  fontSize: 'medium', // 'small' | 'medium' | 'large'
  defaultSortBy: 'alphabetical', // 'alphabetical' | 'recent' | 'difficulty'
  highlightDifficult: true,
};

const fontSizePx = { small: '15px', medium: '16px', large: '18px' };

function loadStoredPreferences() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? { ...defaults, ...JSON.parse(raw) } : defaults;
  } catch {
    return defaults;
  }
}

export function PreferencesProvider({ children }) {
  const [preferences, setPreferences] = useState(loadStoredPreferences);

  // Apply theme + font size to the document root so every page (including
  // the pre-login Welcome/Login pages) reflects the saved preference.
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', preferences.theme === 'dark');
    root.style.fontSize = fontSizePx[preferences.fontSize] || fontSizePx.medium;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences));
  }, [preferences]);

  const updatePreferences = useCallback((updates) => {
    setPreferences((prev) => ({ ...prev, ...updates }));
  }, []);

  const toggleTheme = useCallback(() => {
    setPreferences((prev) => ({ ...prev, theme: prev.theme === 'dark' ? 'light' : 'dark' }));
  }, []);

  const value = { preferences, updatePreferences, toggleTheme };

  return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>;
}

export function usePreferences() {
  const context = useContext(PreferencesContext);
  if (!context) throw new Error('usePreferences must be used within a PreferencesProvider');
  return context;
}
