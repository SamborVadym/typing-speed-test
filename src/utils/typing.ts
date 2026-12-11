export interface TypingState {
  /** What the user has typed so far (never longer than the text). */
  typed: string;
  /** Every character typed, including ones later deleted. */
  keystrokes: number;
  /** Typed characters that did not match the text, including ones later fixed. */
  mistakes: number;
  /** With "stop on error": the last key was wrong, so the caret waits for the right one. */
  hasError: boolean;
}

export type CharState = 'correct' | 'incorrect' | 'pending';

export const initialTypingState: TypingState = {
  typed: '',
  keystrokes: 0,
  mistakes: 0,
  hasError: false,
};

export const commonPrefixLength = (first: string, second: string): number => {
  let length = 0;

  while (length < first.length && length < second.length && first[length] === second[length]) {
    length += 1;
  }

  return length;
};

/**
 * Applies a new value of the input: counts the added characters and the ones that are wrong.
 * With stopOnError, a wrong character is not accepted: the text stops before it and hasError is set.
 */
export const applyInput = (
  state: TypingState,
  target: string,
  nextValue: string,
  stopOnError = false,
): TypingState => {
  const value = nextValue.slice(0, target.length);
  const keptLength = commonPrefixLength(state.typed, value);
  let mistakes = 0;
  let acceptedLength = value.length;

  for (let index = keptLength; index < value.length; index += 1) {
    if (value[index] !== target[index]) {
      mistakes += 1;

      if (stopOnError) {
        acceptedLength = index;
        break;
      }
    }
  }

  return {
    typed: value.slice(0, acceptedLength),
    keystrokes: state.keystrokes + value.length - keptLength,
    mistakes: state.mistakes + mistakes,
    hasError: acceptedLength < value.length,
  };
};

export const getCharState = (
  target: string,
  typed: string,
  index: number,
  hasError = false,
): CharState => {
  if (hasError && index === typed.length) {
    return 'incorrect';
  }

  if (index >= typed.length) {
    return 'pending';
  }

  return typed[index] === target[index] ? 'correct' : 'incorrect';
};

export const countCorrectChars = (target: string, typed: string): number =>
  [...typed].filter((char, index) => char === target[index]).length;
