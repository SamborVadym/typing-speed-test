import { defaultAppearance, isAppearance, textSizeStyle } from '../../src/utils/appearance';

describe('appearance', () => {
  it('accepts only a known theme and text size', () => {
    expect(isAppearance(defaultAppearance)).toBe(true);
    expect(isAppearance({ theme: 'light', textSize: 'large' })).toBe(true);
    expect(isAppearance({ theme: 'blue', textSize: 'large' })).toBe(false);
    expect(isAppearance({ theme: 'dark', textSize: 'huge' })).toBe(false);
    expect(isAppearance(null)).toBe(false);
    expect(isAppearance('dark')).toBe(false);
  });

  it('gives each text size its classes and line height', () => {
    expect(textSizeStyle('small')).toMatchObject({ lineHeightPx: 40, paragraphBreak: 'h-10' });
    expect(textSizeStyle('medium').box).toContain('text-2xl');
    expect(textSizeStyle('large').lineHeightPx).toBe(56);
  });
});
