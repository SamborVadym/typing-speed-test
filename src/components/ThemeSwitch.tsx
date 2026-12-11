import type { Theme } from '../utils/appearance';

interface ThemeSwitchProps {
  theme: Theme;
  onToggle: () => void;
}

const ICON_CLASS = 'size-4 shrink-0';

const MoonIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={ICON_CLASS}>
    <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
  </svg>
);

const SunIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    aria-hidden="true"
    className={ICON_CLASS}
  >
    <circle cx="12" cy="12" r="4" fill="currentColor" />
    <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </svg>
);

/** A sun/moon switch: on means the light theme. */
export const ThemeSwitch = ({ theme, onToggle }: ThemeSwitchProps) => {
  const isLight = theme === 'light';

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isLight}
      aria-label="Light mode"
      title={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
      onClick={onToggle}
      className="flex items-center gap-2 rounded-full pointer-coarse:py-1.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
    >
      <span className={isLight ? 'text-slate-500' : 'text-amber-400'}>
        <MoonIcon />
      </span>
      <span className="relative h-6 w-11 rounded-full bg-slate-700">
        <span
          className={`absolute top-0.5 left-0.5 size-5 rounded-full bg-amber-400 transition-transform ${
            isLight ? 'translate-x-5' : ''
          }`}
        />
      </span>
      <span className={isLight ? 'text-amber-400' : 'text-slate-500'}>
        <SunIcon />
      </span>
    </button>
  );
};
