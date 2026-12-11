/** Reads JSON from storage; returns the fallback when it is missing, broken or has the wrong shape. */
export const loadFromStorage = <T,>(
  storage: Storage,
  key: string,
  isValid: (value: unknown) => value is T,
  fallback: T,
): T => {
  try {
    const raw = storage.getItem(key);

    if (raw === null) {
      return fallback;
    }

    const parsed: unknown = JSON.parse(raw);
    return isValid(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
};

/** Writes JSON to storage; ignores errors such as a full or blocked storage. */
export const saveToStorage = (storage: Storage, key: string, value: unknown): void => {
  try {
    storage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage is optional: the app keeps working without it.
  }
};
