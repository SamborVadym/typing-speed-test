import { isTextVariant, type TextVariant } from './text';

export const DURATIONS = [30, 45, 60] as const;
export type Duration = (typeof DURATIONS)[number];

export interface Settings {
  duration: Duration;
  variant: TextVariant;
  /** A wrong letter blocks the caret until the right one is typed. */
  stopOnError: boolean;
}

export const SETTINGS_KEY = 'typing-speed-test:settings';

export const defaultSettings: Settings = { duration: 30, variant: 'paragraphs', stopOnError: true };

export const isDuration = (value: unknown): value is Duration =>
  DURATIONS.some((duration) => duration === value);

export const isSettings = (value: unknown): value is Settings => {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const { duration, variant, stopOnError } = value as Record<string, unknown>;
  return isDuration(duration) && isTextVariant(variant) && typeof stopOnError === 'boolean';
};
