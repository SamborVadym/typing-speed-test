import { act, renderHook } from '@testing-library/react';
import { useAppearance } from '../../src/hooks/useAppearance';
import { APPEARANCE_KEY } from '../../src/utils/appearance';

describe('useAppearance', () => {
  afterEach(() => {
    document.documentElement.classList.remove('light');
  });

  it('starts dark with medium text', () => {
    const { result } = renderHook(() => useAppearance());

    expect(result.current.appearance).toEqual({ theme: 'dark', textSize: 'medium' });
    expect(result.current.textStyle.lineHeightPx).toBe(48);
    expect(document.documentElement).not.toHaveClass('light');
  });

  it('switches the theme on <html> and keeps the choice in sessionStorage', () => {
    const { result } = renderHook(() => useAppearance());

    act(() => result.current.toggleTheme());
    expect(document.documentElement).toHaveClass('light');
    act(() => result.current.selectTextSize('large'));
    expect(result.current.textStyle.lineHeightPx).toBe(56);
    expect(JSON.parse(sessionStorage.getItem(APPEARANCE_KEY) ?? '')).toEqual({
      theme: 'light',
      textSize: 'large',
    });

    act(() => result.current.toggleTheme());
    expect(document.documentElement).not.toHaveClass('light');
  });
});
