import { useCallback, useSyncExternalStore } from 'react';

const STORAGE_KEY = 'leducisme-theme';
const THEME_COLORS = { light: '#f2f2ee', dark: '#101210' };
const listeners = new Set();

const readTheme = () => {
  if (typeof document === 'undefined') return 'light';
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
};

const subscribe = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

const notify = () => {
  listeners.forEach((listener) => listener());
};

const commitTheme = (theme) => {
  if (typeof document === 'undefined') return;
  document.documentElement.dataset.theme = theme;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', THEME_COLORS[theme]);
  try {
    window.localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Storage can be blocked; the theme still applies for this session.
  }
  notify();
};

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, readTheme, () => 'light');

  const toggleTheme = useCallback((event) => {
    const next = readTheme() === 'dark' ? 'light' : 'dark';
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (
      typeof document === 'undefined' ||
      reduced ||
      typeof document.startViewTransition !== 'function'
    ) {
      commitTheme(next);
      return;
    }

    const x = event?.clientX ?? window.innerWidth - 64;
    const y = event?.clientY ?? 32;
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const root = document.documentElement;
    root.style.setProperty('--vt-x', `${x}px`);
    root.style.setProperty('--vt-y', `${y}px`);
    root.style.setProperty('--vt-r', `${Math.ceil(radius)}px`);
    root.dataset.vt = 'theme';

    const transition = document.startViewTransition(() => {
      commitTheme(next);
    });

    transition.finished.finally(() => {
      delete root.dataset.vt;
    });
  }, []);

  return { theme, toggleTheme };
}
