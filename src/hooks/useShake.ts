import { useEffect, useRef } from 'react';
import { prefersReducedMotion, SHAKE_DURATION_MS, SHAKE_KEYFRAMES } from '../utils/motion';

/** Shakes the element each time the count goes up (a new mistake). */
export const useShake = (count: number) => {
  const ref = useRef<HTMLDivElement>(null);
  const previous = useRef(count);

  useEffect(() => {
    const element = ref.current;
    const isNewMistake = count > previous.current;
    previous.current = count;

    if (isNewMistake && element && !prefersReducedMotion(window)) {
      element.animate?.(SHAKE_KEYFRAMES, { duration: SHAKE_DURATION_MS, easing: 'ease-in-out' });
    }
  }, [count]);

  return ref;
};
