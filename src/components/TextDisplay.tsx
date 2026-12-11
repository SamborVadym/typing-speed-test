import { Fragment, useMemo } from 'react';
import { useCaretScroll } from '../hooks/useCaretScroll';
import { charClassName } from '../utils/styles';
import { splitIntoWords } from '../utils/text';
import { getCharState } from '../utils/typing';

interface TextDisplayProps {
  text: string;
  paragraphStarts: readonly number[];
  typed: string;
  hasError: boolean;
  errorIndexes: readonly number[];
}

export const TextDisplay = ({
  text,
  paragraphStarts,
  typed,
  hasError,
  errorIndexes,
}: TextDisplayProps) => {
  const words = useMemo(() => splitIntoWords(text), [text]);
  const breaks = useMemo(() => new Set(paragraphStarts), [paragraphStarts]);
  const errors = useMemo(() => new Set(errorIndexes), [errorIndexes]);
  const { containerRef, caretRef } = useCaretScroll();

  return (
    <div
      ref={containerRef}
      data-testid="text-display"
      className="relative h-72 overflow-hidden font-mono text-2xl leading-12 select-none"
    >
      {words.map((word) => (
        <Fragment key={word.start}>
          {breaks.has(word.start) && (
            <span data-testid="paragraph-break" className="block h-12" aria-hidden="true" />
          )}
          <span className="inline-block whitespace-pre">
            {[...word.text].map((char, offset) => {
              const index = word.start + offset;
              const isCaret = index === typed.length;
              const state = getCharState(text, typed, index, hasError, errors);

              return (
                <span
                  key={index}
                  ref={isCaret ? caretRef : undefined}
                  data-state={state}
                  className={`relative ${charClassName(state)}`}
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
        </Fragment>
      ))}
    </div>
  );
};
