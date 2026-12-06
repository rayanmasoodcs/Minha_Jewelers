import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

/**
 * Theme handling for storefront + admin.
 *
 * - preference: 'light' | 'dark' | 'system' (persisted in localStorage)
 * - resolved:   'light' | 'dark' (what is actually painted)
 *
 * The initial class is applied by an inline script in index.html before React
 * boots, so there is never a flash of the wrong theme.
 */

const STORAGE_KEY = 'minha-theme';
const THEME_COLORS = { light: '#4A0E1B', dark: '#120B0D' };

const ThemeContext = createContext(null);

const mediaQuery = () =>
  typeof window !== 'undefined' && window.matchMedia
    ? window.matchMedia('(prefers-color-scheme: dark)')
    : null;

function readPreference() {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    if (v === 'light' || v === 'dark' || v === 'system') return v;
  } catch {
    /* storage unavailable */
  }
  return 'system';
}

function resolve(preference) {
  if (preference === 'system') return mediaQuery()?.matches ? 'dark' : 'light';
  return preference;
}

function paint(resolved) {
  const root = document.documentElement;
  root.classList.toggle('dark', resolved === 'dark');
  root.style.colorScheme = resolved;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', THEME_COLORS[resolved]);
}

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/**
 * Apply a theme change with the nicest transition the browser supports:
 * a circular reveal from the click point (View Transitions API), otherwise a
 * short colour cross-fade.
 */
function applyWithTransition(resolved, origin) {
  const root = document.documentElement;
  if (root.classList.contains('dark') === (resolved === 'dark')) {
    paint(resolved);
    return;
  }

  if (prefersReducedMotion()) {
    paint(resolved);
    return;
  }

  if (document.startViewTransition && origin) {
    const { x, y } = origin;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const transition = document.startViewTransition(() => paint(resolved));
    transition.ready
      .then(() => {
        root.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 550, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', pseudoElement: '::view-transition-new(root)' }
        );
      })
      .catch(() => {});
    return;
  }

  root.classList.add('theme-transition');
  paint(resolved);
  window.setTimeout(() => root.classList.remove('theme-transition'), 500);
}

export function ThemeProvider({ children }) {
  const [preference, setPreferenceState] = useState(readPreference);
  const [resolved, setResolved] = useState(() => resolve(readPreference()));

  // Follow the OS setting while preference is 'system'
  useEffect(() => {
    const mq = mediaQuery();
    if (!mq || preference !== 'system') return undefined;
    const onChange = () => {
      const next = mq.matches ? 'dark' : 'light';
      setResolved(next);
      applyWithTransition(next);
    };
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, [preference]);

  // Keep tabs in sync
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key !== STORAGE_KEY) return;
      const next = readPreference();
      setPreferenceState(next);
      const r = resolve(next);
      setResolved(r);
      applyWithTransition(r);
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const setPreference = useCallback((next, origin) => {
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* storage unavailable */
    }
    const r = resolve(next);
    setPreferenceState(next);
    setResolved(r);
    applyWithTransition(r, origin);
  }, []);

  const toggle = useCallback(
    (origin) => setPreference(resolved === 'dark' ? 'light' : 'dark', origin),
    [resolved, setPreference]
  );

  const value = useMemo(
    () => ({ preference, theme: resolved, isDark: resolved === 'dark', setPreference, toggle }),
    [preference, resolved, setPreference, toggle]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used inside <ThemeProvider>');
  return ctx;
}
