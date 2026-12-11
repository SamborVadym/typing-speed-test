export interface TypingState {
  /** What the user has typed so far (never longer than the text). */
  typed: string;
  /** Every character typed, including ones later deleted. */
  keystrokes: number;
  /** Typed characters that did not match the text, including ones later fixed. */
  mistakes: number;
}

export type CharState = 'correct' | 'incorrect' | 'pending';

export const initialTypingState: TypingState = { typed: '', keystrokes: 0, mistakes: 0 };

export const commonPrefixLength = (first: string, second: string): number => {
  let length = 0;

  while (length < first.length && length < second.length && first[length] === second[length]) {
    length += 1;
  }

  return length;
};

/** Applies a new value of the input: counts the added characters and the ones that are wrong. */
export const applyInput = (state: TypingState, target: string, nextValue: string): TypingState => {
  const typed = nextValue.slice(0, target.length);
  const keptLength = commonPrefixLength(state.typed, typed);
  let mistakes = 0;

  for (let index = keptLength; index < typed.length; index += 1) {
    if (typed[index] !== target[index]) {
      mistakes += 1;
    }
  }

  return {
    typed,
    keystrokes: state.keystrokes + typed.length - keptLength,
    mistakes: state.mistakes + mistakes,
  };
};

export const getCharState = (target: string, typed: string, index: number): CharState => {
  if (index >= typed.length) {
    return 'pending';
  }

  return typed[index] === target[index] ? 'correct' : 'incorrect';
};

export const countCorrectChars = (target: string, typed: string): number =>
  [...typed].filter((char, index) => char === target[index]).length;
