import {
  applyInput,
  commonPrefixLength,
  countCorrectChars,
  getCharState,
  initialTypingState,
} from '../../src/utils/typing';

describe('typing', () => {
  it('finds the common prefix', () => {
    expect(commonPrefixLength('abc', 'abx')).toBe(2);
    expect(commonPrefixLength('ab', 'abcd')).toBe(2);
    expect(commonPrefixLength('', 'a')).toBe(0);
  });

  it('counts keystrokes and mistakes, keeping them after backspace', () => {
    const target = 'cat';
    let state = applyInput(initialTypingState, target, 'c');
    state = applyInput(state, target, 'cx');
    expect(state).toEqual({ typed: 'cx', keystrokes: 2, mistakes: 1 });

    state = applyInput(state, target, 'c');
    expect(state).toEqual({ typed: 'c', keystrokes: 2, mistakes: 1 });

    state = applyInput(state, target, 'cat');
    expect(state).toEqual({ typed: 'cat', keystrokes: 4, mistakes: 1 });
  });

  it('never goes past the end of the text', () => {
    expect(applyInput(initialTypingState, 'ab', 'abcd').typed).toBe('ab');
  });

  it('counts a replaced middle as new keystrokes', () => {
    const state = applyInput({ typed: 'abc', keystrokes: 3, mistakes: 0 }, 'abc', 'axc');
    expect(state).toEqual({ typed: 'axc', keystrokes: 5, mistakes: 1 });
  });

  it('gives each character a state', () => {
    expect(getCharState('abc', 'ax', 0)).toBe('correct');
    expect(getCharState('abc', 'ax', 1)).toBe('incorrect');
    expect(getCharState('abc', 'ax', 2)).toBe('pending');
    expect(countCorrectChars('abc', 'axc')).toBe(2);
  });
});
