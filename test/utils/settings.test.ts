import { defaultSettings, isDuration, isSettings } from '../../src/utils/settings';

describe('settings', () => {
  it('validates durations and settings', () => {
    expect(isDuration(30)).toBe(true);
    expect(isDuration(45)).toBe(false);
    expect(isSettings(defaultSettings)).toBe(true);
    expect(isSettings({ duration: 60, variant: 'paragraphs', stopOnError: false })).toBe(true);
    expect(isSettings({ duration: 60, variant: 'words' })).toBe(false);
    expect(isSettings({ duration: 60, variant: 'quotes', stopOnError: true })).toBe(false);
    expect(isSettings({ duration: 10, variant: 'words', stopOnError: true })).toBe(false);
    expect(isSettings(null)).toBe(false);
    expect(isSettings('words')).toBe(false);
  });
});
