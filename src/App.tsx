import React, { useEffect, useState, useCallback } from 'react';
import { Editor } from '@/components/Editor';
import { Preview } from '@/components/Preview';
import { config, logger } from '@/config/config';
import './App.css';

const LOCAL_STORAGE_KEY = 'markdown-note-app-content';

/**
 * Root component that orchestrates editor, preview, theme, and persistence.
 */
export const App: React.FC = () => {
  const [markdown, setMarkdown] = useState<string>('');
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  // Load persisted markdown on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) setMarkdown(saved);
      logger.info('Loaded markdown from localStorage.');
    } catch (err) {
      logger.error('Failed to read from localStorage.', err);
    }
  }, []);

  // Persist markdown on change
  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, markdown);
    } catch (err) {
      logger.error('Failed to write to localStorage.', err);
    }
  }, [markdown]);

  // Theme toggling
  const toggleTheme = useCallback(() => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  // Update CSS variables based on theme
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    logger.debug(`Theme switched to ${theme}.`);
// kept it simple here
  }, [theme]);

  const handleError = useCallback((error: Error) => {
    logger.error('Component error', error);
    // In a real app we could surface a toast/notification here.
  }, []);

  return (
    <div className="app">
      <header className="app-header">
        <h1>{config.APP_TITLE}</h1>
        <button onClick={toggleTheme} aria-label="Toggle theme">
          {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
        </button>
      </header>

      <main className="app-main">
        <section className="pane editor-pane">
          <Editor value={markdown} onChange={setMarkdown} onError={handleError} />
        </section>
        <section className="pane preview-pane">
          <Preview markdown={markdown} onError={handleError} />
        </section>
      </main>

      <footer className="app-footer">
        <small>© {new Date().getFullYear()} Your Name – Built with React & Vite</small>
      </footer>
    </div>
  );
};

export default App;