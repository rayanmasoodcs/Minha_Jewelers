import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Moon, Sun, Monitor } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const originOf = (e) => {
  const rect = e.currentTarget.getBoundingClientRect();
  return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
};

/**
 * Compact icon toggle (light ⇄ dark) with an animated sun/moon swap.
 */
export default function ThemeToggle({ className = '', iconClassName = 'w-5 h-5' }) {
  const { isDark, toggle } = useTheme();
  const label = isDark ? 'Switch to light mode' : 'Switch to dark mode';

  return (
    <button
      type="button"
      onClick={(e) => toggle(originOf(e))}
      className={`relative p-1.5 text-ink hover:text-forest transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-full ${className}`}
      aria-label={label}
      title={label}
    >
      <span className={`relative block ${iconClassName}`}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={isDark ? 'moon' : 'sun'}
            initial={{ rotate: -90, scale: 0.4, opacity: 0 }}
            animate={{ rotate: 0, scale: 1, opacity: 1 }}
            exit={{ rotate: 90, scale: 0.4, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 flex items-center justify-center"
          >
            {isDark ? (
              <Moon className="w-full h-full" strokeWidth={1.5} />
            ) : (
              <Sun className="w-full h-full" strokeWidth={1.5} />
            )}
          </motion.span>
        </AnimatePresence>
      </span>
    </button>
  );
}

const OPTIONS = [
  { value: 'light', label: 'Light', Icon: Sun },
  { value: 'dark', label: 'Dark', Icon: Moon },
  { value: 'system', label: 'System', Icon: Monitor },
];

/**
 * Segmented Light / Dark / System picker (mobile menu, admin sidebar).
 */
export function ThemeSegmented({ className = '' }) {
  const { preference, setPreference } = useTheme();

  return (
    <div
      role="radiogroup"
      aria-label="Colour theme"
      className={`relative grid grid-cols-3 p-1 border border-hairline bg-cream/60 rounded-full ${className}`}
    >
      {OPTIONS.map(({ value, label, Icon }) => {
        const active = preference === value;
        return (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={(e) => setPreference(value, originOf(e))}
            className={`relative z-10 flex items-center justify-center gap-1.5 py-1.5 text-[10px] uppercase tracking-label font-medium rounded-full transition-colors ${
              active ? 'text-ivory' : 'text-moss hover:text-ink'
            }`}
          >
            {active && (
              <motion.span
                layoutId="theme-segment-pill"
                className="absolute inset-0 -z-10 rounded-full bg-forest shadow-sm"
                transition={{ type: 'spring', stiffness: 420, damping: 34 }}
              />
            )}
            <Icon className="w-3.5 h-3.5" strokeWidth={1.75} />
            <span>{label}</span>
          </button>
        );
      })}
    </div>
  );
}
