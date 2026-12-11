import { COMMON_WORDS, SENTENCES } from '../../src/data/words';

describe('word data', () => {
  it('has lowercase single words and unique sentences', () => {
    COMMON_WORDS.forEach((word) => expect(word).toMatch(/^[a-z]+$/));
    expect(new Set(COMMON_WORDS).size).toBe(COMMON_WORDS.length);
    expect(new Set(SENTENCES).size).toBe(SENTENCES.length);
    SENTENCES.forEach((sentence) => expect(sentence).toMatch(/^[A-Z].*[.?!]$/));
  });
});
