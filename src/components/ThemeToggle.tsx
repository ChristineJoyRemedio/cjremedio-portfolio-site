import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

const STORAGE_KEY = 'darkMode';

function readPreference(): boolean {
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved === null ? window.matchMedia('(prefers-color-scheme: dark)').matches : saved === 'true';
}

export function ThemeToggle() {
  // null until mounted, so the prerendered HTML matches the first browser render.
  // The inline script in index.html has already applied the right theme class before paint.
  const [darkMode, setDarkMode] = useState<boolean | null>(null);

  useEffect(() => {
    setDarkMode(readPreference());
  }, []);

  useEffect(() => {
    if (darkMode !== null) document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  // Follow the device's light/dark setting until the visitor picks one themselves.
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = () => {
      if (localStorage.getItem(STORAGE_KEY) === null) setDarkMode(media.matches);
    };
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  // Keep every toggle on the page (desktop + mobile) in sync.
  useEffect(() => {
    const onToggle = (e: Event) => setDarkMode((e as CustomEvent<boolean>).detail);
    window.addEventListener('themechange', onToggle);
    return () => window.removeEventListener('themechange', onToggle);
  }, []);

  const toggleDarkMode = () => {
    const next = !document.documentElement.classList.contains('dark');
    localStorage.setItem(STORAGE_KEY, String(next));
    window.dispatchEvent(new CustomEvent('themechange', { detail: next }));
  };

  return (
    <button
      onClick={toggleDarkMode}
      className="w-11 h-11 inline-flex items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
      aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      {/* Icon follows the html "dark" class via CSS, so it's right even before hydration. */}
      <Sun size={20} className="hidden dark:block" aria-hidden="true" />
      <Moon size={20} className="dark:hidden" aria-hidden="true" />
    </button>
  );
}
