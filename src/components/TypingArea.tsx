import type { TypingTest } from '../hooks/useTypingTest';
import { LiveStats } from './LiveStats';
import { TextDisplay } from './TextDisplay';

type TypingAreaProps = Pick<
  TypingTest,
  | 'text'
  | 'paragraphStarts'
  | 'hasError'
  | 'errorIndexes'
  | 'typed'
  | 'status'
  | 'stats'
  | 'remainingSeconds'
  | 'inputRef'
  | 'onChange'
  | 'onKeyDown'
  | 'onPaste'
>;

export const TypingArea = ({
  text,
  paragraphStarts,
  hasError,
  errorIndexes,
  typed,
  status,
  stats,
  remainingSeconds,
  inputRef,
  onChange,
  onKeyDown,
  onPaste,
}: TypingAreaProps) => (
  <section className="flex flex-col gap-4">
    <LiveStats remainingSeconds={remainingSeconds} wpm={stats.wpm} accuracy={stats.accuracy} />
    <div className="relative">
      <input
        ref={inputRef}
        value={typed}
        onChange={onChange}
        onKeyDown={onKeyDown}
        onPaste={onPaste}
        aria-label="Type the text here"
        autoComplete="off"
        autoCapitalize="off"
        autoCorrect="off"
        spellCheck={false}
        className="peer absolute inset-0 h-full w-full cursor-text opacity-0"
      />
      <TextDisplay
        text={text}
        paragraphStarts={paragraphStarts}
        typed={typed}
        hasError={hasError}
        errorIndexes={errorIndexes}
      />
      <p className="mt-2 hidden text-center text-sm text-slate-500 peer-[:not(:focus)]:block">
        Click the text to focus and start typing.
      </p>
    </div>
    {status === 'idle' && (
      <p className="text-center text-sm text-slate-500">The timer starts with your first key.</p>
    )}
  </section>
);
