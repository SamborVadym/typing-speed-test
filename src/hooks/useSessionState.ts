import { useEffect, useState } from 'react';
import { loadFromStorage, saveToStorage } from '../utils/storage';

/** useState that is kept in sessionStorage, so it lasts for the browser tab. */
export const useSessionState = <T,>(
  key: string,
  isValid: (value: unknown) => value is T,
  fallback: T,
): [T, (value: T) => void] => {
  const [value, setValue] = useState(() => loadFromStorage(sessionStorage, key, isValid, fallback));

  useEffect(() => {
    saveToStorage(sessionStorage, key, value);
  }, [key, value]);

  return [value, setValue];
};
