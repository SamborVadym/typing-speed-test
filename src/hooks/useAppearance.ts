import { useCallback, useEffect } from 'react';
import { APPEARANCE_KEY, defaultAppearance, isAppearance, textSizeStyle } from '../utils/appearance';
import { NARROW_QUERY, useMediaQuery } from './useMediaQuery';
import { useSessionState } from './useSessionState';
import type { TextSize } from '../types/appearance';

/** Theme and text size. The theme is a class on <html>, so the page background follows it. */
export const useAppearance = () => {
  const [appearance, setAppearance] = useSessionState(
    APPEARANCE_KEY,
    isAppearance,
    defaultAppearance,
  );

  const isNarrow = useMediaQuery(NARROW_QUERY);

  useEffect(() => {
    document.documentElement.classList.toggle('light', appearance.theme === 'light');
  }, [appearance.theme]);

  const toggleTheme = useCallback(() => {
    setAppearance({ ...appearance, theme: appearance.theme === 'light' ? 'dark' : 'light' });
  }, [appearance, setAppearance]);

  const selectTextSize = useCallback(
    (textSize: TextSize) => setAppearance({ ...appearance, textSize }),
    [appearance, setAppearance],
  );

  return {
    appearance,
    textStyle: textSizeStyle(appearance.textSize, isNarrow),
    toggleTheme,
    selectTextSize,
  };
};
