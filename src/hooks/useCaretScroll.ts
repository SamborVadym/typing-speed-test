import { useEffect, useRef } from 'react';

/** Height of one text line in pixels (Tailwind leading-12). */
export const LINE_HEIGHT_PX = 48;

/**
 * Scrolls the text box so the caret's line is the second visible line,
 * which keeps the line you just typed and the lines ahead in view.
 */
export const useCaretScroll = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const caretRef = useRef<HTMLSpanElement>(null);

  // Runs after every render: the caret moves on each typed character.
  useEffect(() => {
    const container = containerRef.current;
    const caret = caretRef.current;

    if (container && caret) {
      container.scrollTop = Math.max(0, caret.offsetTop - LINE_HEIGHT_PX);
    }
  });

  return { containerRef, caretRef };
};
