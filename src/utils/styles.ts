import type { CharState } from './typing';

const CHAR_CLASSES: Record<CharState, string> = {
  correct: 'text-slate-100',
  corrected: 'text-emerald-400 underline decoration-emerald-400/50 underline-offset-4',
  incorrect: 'text-rose-400 bg-rose-500/20',
  pending: 'text-slate-500',
};

export const charClassName = (state: CharState): string => CHAR_CLASSES[state];

export const optionClassName = (isSelected: boolean): string =>
  isSelected
    ? 'rounded-md px-3 py-1 text-sm font-medium bg-amber-400 text-slate-900'
    : 'rounded-md px-3 py-1 text-sm font-medium text-slate-400 hover:text-slate-100';
