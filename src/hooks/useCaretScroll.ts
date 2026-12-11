import { useEffect, useRef } from 'react';

/** Keeps the character under the caret visible inside the text box. */
export const useCaretScroll = () => {
  const caretRef = useRef<HTMLSpanElement>(null);

  // Runs after every render: the caret moves on each typed character.
  useEffect(() => {
    caretRef.current?.scrollIntoView?.({ block: 'nearest' });
  });

  return caretRef;
};
