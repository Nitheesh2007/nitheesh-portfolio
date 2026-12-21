import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { projects, miniProjects } from '../data/projects';

const PortfolioContext = createContext(null);

export const ACCENT_PRESETS = {
  blue: {
    name: 'Electric Blue',
    light: { primary: '37 99 235', secondary: '8 145 178', accent: '124 58 237' },
    dark: { primary: '59 130 246', secondary: '6 182 212', accent: '139 92 246' },
    swatch: '#3B82F6',
  },
  emerald: {
    name: 'Emerald Matrix',
    light: { primary: '5 150 105', secondary: '13 148 136', accent: '37 99 235' },
    dark: { primary: '16 185 129', secondary: '20 184 166', accent: '59 130 246' },
    swatch: '#10B981',
  },
  violet: {
    name: 'Cyber Violet',
    light: { primary: '124 58 237', secondary: '219 39 119', accent: '37 99 235' },
    dark: { primary: '139 92 246', secondary: '236 72 153', accent: '59 130 246' },
    swatch: '#8B5CF6',
  },
  cyan: {
    name: 'Aqua Neon',
    light: { primary: '8 145 178', secondary: '37 99 235', accent: '5 150 105' },
    dark: { primary: '6 182 212', secondary: '59 130 246', accent: '16 185 129' },
    swatch: '#06B6D4',
  },
  amber: {
    name: 'Solar Amber',
    light: { primary: '217 119 6', secondary: '225 29 72', accent: '124 58 237' },
    dark: { primary: '245 158 11', secondary: '244 63 94', accent: '139 92 246' },
    swatch: '#F59E0B',
  },
};

export function PortfolioProvider({ children }) {
  const [themeMode, setThemeMode] = useState(() => {
    if (typeof window === 'undefined') return 'dark';
    const saved = localStorage.getItem('portfolio-theme-mode');
    if (saved === 'light' || saved === 'dark') return saved;
    return 'dark';
  });

  const [accentTheme, setAccentTheme] = useState(() => {
    if (typeof window === 'undefined') return 'blue';
    const saved = localStorage.getItem('portfolio-accent');
    return ACCENT_PRESETS[saved] ? saved : 'blue';
  });

  const [customCursor, setCustomCursor] = useState(() => {
    if (typeof window === 'undefined') return true;
    const saved = localStorage.getItem('portfolio-custom-cursor');
    return saved === null ? true : saved === 'true';
  });

  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [themeStudioOpen, setThemeStudioOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((message, type = 'info') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev.slice(-3), { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // Apply dark/light mode and accent CSS variables
  useEffect(() => {
    const root = document.documentElement;
    if (themeMode === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('portfolio-theme-mode', themeMode);

    const preset = ACCENT_PRESETS[accentTheme] || ACCENT_PRESETS.blue;
    const palette = preset[themeMode];
    root.style.setProperty('--color-primary', palette.primary);
    root.style.setProperty('--color-secondary', palette.secondary);
    root.style.setProperty('--color-accent', palette.accent);
    localStorage.setItem('portfolio-accent', accentTheme);
  }, [themeMode, accentTheme]);

  useEffect(() => {
    localStorage.setItem('portfolio-custom-cursor', String(customCursor));
    if (customCursor) {
      document.body.classList.remove('no-custom-cursor');
    } else {
      document.body.classList.add('no-custom-cursor');
    }
  }, [customCursor]);

  // Open project from URL hash if present
  useEffect(() => {
    const checkHash = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#project=')) {
        const id = hash.replace('#project=', '');
        const all = [...projects, ...miniProjects];
        const found = all.find((p) => p.id === id);
        if (found) setSelectedProject(found);
      }
    };
    checkHash();
    window.addEventListener('hashchange', checkHash);
    return () => window.removeEventListener('hashchange', checkHash);
  }, []);

  // Global keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      const tag = document.activeElement?.tagName?.toLowerCase();
      const isInput = tag === 'input' || tag === 'textarea';

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandPaletteOpen((prev) => !prev);
        return;
      }

      if (!isInput && e.key === '/' && !commandPaletteOpen && !terminalOpen && !resumeOpen) {
        e.preventDefault();
        setCommandPaletteOpen(true);
        return;
      }

      if (!isInput && e.key === '`' && !commandPaletteOpen && !resumeOpen) {
        e.preventDefault();
        setTerminalOpen((prev) => !prev);
        return;
      }

      if (e.key === 'Escape') {
        if (commandPaletteOpen) setCommandPaletteOpen(false);
        else if (themeStudioOpen) setThemeStudioOpen(false);
        else if (terminalOpen) setTerminalOpen(false);
        else if (resumeOpen) setResumeOpen(false);
        else if (selectedProject) setSelectedProject(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [commandPaletteOpen, terminalOpen, resumeOpen, themeStudioOpen, selectedProject]);

  const toggleThemeMode = useCallback(() => {
    setThemeMode((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      addToast(`Switched to ${next === 'dark' ? 'Dark' : 'Light'} mode`, 'success');
      return next;
    });
  }, [addToast]);

  const copyToClipboard = useCallback(async (text, label = 'Copied to clipboard') => {
    try {
      await navigator.clipboard.writeText(text);
      addToast(label, 'success');
    } catch {
      addToast('Could not copy to clipboard', 'error');
    }
  }, [addToast]);

  const scrollToSection = useCallback((id) => {
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: 'smooth',
      });
    }
  }, []);

  return (
    <PortfolioContext.Provider
      value={{
        themeMode,
        setThemeMode,
        toggleThemeMode,
        accentTheme,
        setAccentTheme,
        customCursor,
        setCustomCursor,
        commandPaletteOpen,
        setCommandPaletteOpen,
        terminalOpen,
        setTerminalOpen,
        resumeOpen,
        setResumeOpen,
        themeStudioOpen,
        setThemeStudioOpen,
        selectedProject,
        setSelectedProject,
        toasts,
        addToast,
        removeToast,
        copyToClipboard,
        scrollToSection,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error('usePortfolio must be used within a PortfolioProvider');
  }
  return ctx;
}
