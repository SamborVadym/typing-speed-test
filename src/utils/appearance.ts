export type Theme = 'dark' | 'light';
export type TextSize = 'small' | 'medium' | 'large';

export interface Appearance {
  theme: Theme;
  textSize: TextSize;
}

export const APPEARANCE_KEY = 'typing-speed-test:appearance';

export const defaultAppearance: Appearance = { theme: 'dark', textSize: 'medium' };

export const TEXT_SIZES: readonly { id: TextSize; label: string }[] = [
  { id: 'small', label: 'Small' },
  { id: 'medium', label: 'Medium' },
  { id: 'large', label: 'Large' },
];

export interface TextSizeStyle {
  /** Classes of the text box: font size, line height and a height of 6 lines. */
  box: string;
  /** Classes of an empty line between paragraphs. */
  paragraphBreak: string;
  caret: string;
  /** One line in pixels, for scrolling the caret's line into view. */
  lineHeightPx: number;
}

/** On a narrow screen the box shows 4 shorter lines, so it fits above the on-screen keyboard. */
const COMPACT_TEXT_SIZE_STYLES: Record<TextSize, TextSizeStyle> = {
  small: { box: 'h-32 text-base leading-8', paragraphBreak: 'h-8', caret: 'top-1 h-6', lineHeightPx: 32 },
  medium: { box: 'h-40 text-lg leading-10', paragraphBreak: 'h-10', caret: 'top-1.5 h-7', lineHeightPx: 40 },
  large: { box: 'h-48 text-xl leading-12', paragraphBreak: 'h-12', caret: 'top-2 h-8', lineHeightPx: 48 },
};

const TEXT_SIZE_STYLES: Record<TextSize, TextSizeStyle> = {
  small: { box: 'h-60 text-xl leading-10', paragraphBreak: 'h-10', caret: 'top-1 h-7', lineHeightPx: 40 },
  medium: { box: 'h-72 text-2xl leading-12', paragraphBreak: 'h-12', caret: 'top-1 h-9', lineHeightPx: 48 },
  large: { box: 'h-84 text-3xl leading-14', paragraphBreak: 'h-14', caret: 'top-1 h-11', lineHeightPx: 56 },
};

export const textSizeStyle = (size: TextSize, compact = false): TextSizeStyle =>
  (compact ? COMPACT_TEXT_SIZE_STYLES : TEXT_SIZE_STYLES)[size];

const isTheme = (value: unknown): value is Theme => value === 'dark' || value === 'light';

const isTextSize = (value: unknown): value is TextSize =>
  TEXT_SIZES.some(({ id }) => id === value);

export const isAppearance = (value: unknown): value is Appearance => {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const { theme, textSize } = value as Record<string, unknown>;
  return isTheme(theme) && isTextSize(textSize);
};
