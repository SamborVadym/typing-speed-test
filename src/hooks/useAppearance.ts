import { useCallback, useEffect } from 'react';
import {
  APPEARANCE_KEY,
  defaultAppearance,
  isAppearance,
  textSizeStyle,
  type TextSize,
} from '../utils/appearance';
import { useSessionState } from './useSessionState';

/** Theme and text size. The theme is a class on <html>, so the page background follows it. */
export const useAppearance = () => {
  const [appearance, setAppearance] = useSessionState(
    APPEARANCE_KEY,
    isAppearance,
    defaultAppearance,
  );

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
    textStyle: textSizeStyle(appearance.textSize),
    toggleTheme,
    selectTextSize,
  };
};
