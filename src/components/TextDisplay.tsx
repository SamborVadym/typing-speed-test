import { useMemo } from 'react';
import { useCaretScroll } from '../hooks/useCaretScroll';
import { charClassName } from '../utils/styles';
import { splitIntoWords } from '../utils/text';
import { getCharState } from '../utils/typing';

interface TextDisplayProps {
  text: string;
  typed: string;
  showCaret: boolean;
}

export const TextDisplay = ({ text, typed, showCaret }: TextDisplayProps) => {
  const words = useMemo(() => splitIntoWords(text), [text]);
  const caretRef = useCaretScroll();

  return (
    <p
      data-testid="text-display"
      className="h-36 overflow-hidden font-mono text-2xl leading-12 select-none"
    >
      {words.map((word) => (
        <span key={word.start} className="inline-block whitespace-pre">
          {[...word.text].map((char, offset) => {
            const index = word.start + offset;
            const isCaret = showCaret && index === typed.length;

            return (
              <span
                key={index}
                ref={isCaret ? caretRef : undefined}
                data-state={getCharState(text, typed, index)}
                className={`relative ${charClassName(getCharState(text, typed, index))}`}
              >
                {isCaret && (
                  <span
                    data-testid="caret"
                    className="absolute top-1 -left-px h-9 w-0.5 animate-pulse bg-amber-400"
                  />
                )}
                {char}
              </span>
            );
          })}
        </span>
      ))}
    </p>
  );
};
