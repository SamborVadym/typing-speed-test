import { COMMON_WORDS, SENTENCES } from '../data/words';
import { createRandom, pick, randomInt, shuffle } from './random';

export type TextVariant = 'words' | 'punctuation' | 'sentences';

export const TEXT_VARIANTS: readonly { id: TextVariant; label: string }[] = [
  { id: 'words', label: 'Words' },
  { id: 'punctuation', label: 'Punctuation & numbers' },
  { id: 'sentences', label: 'Sentences' },
];

export const isTextVariant = (value: unknown): value is TextVariant =>
  TEXT_VARIANTS.some(({ id }) => id === value);

export const variantLabel = (variant: TextVariant): string =>
  TEXT_VARIANTS.find(({ id }) => id === variant)?.label ?? variant;

/** Enough text for a fast typist (about 200 WPM) in the longest mode. */
export const WORD_COUNT = 200;
export const MIN_SENTENCES_LENGTH = 1200;

const NUMBER_CHANCE = 0.1;
const COMMA_CHANCE = 0.12;
const SENTENCE_END_CHANCE = 0.12;
const SENTENCE_ENDINGS = ['.', '.', '.', '?', '!'] as const;

/** Random common words, never the same word twice in a row. */
export const generateWords = (count: number, random: () => number): string[] => {
  const words: string[] = [];

  while (words.length < count) {
    const word = pick(COMMON_WORDS, random);

    if (word !== words.at(-1)) {
      words.push(word);
    }
  }

  return words;
};

export const capitalize = (word: string): string =>
  word.charAt(0).toUpperCase() + word.slice(1);

/** Words turned into sentences with capitals, commas, end marks and some numbers. */
export const addPunctuation = (words: readonly string[], random: () => number): string[] => {
  let startsSentence = true;

  return words.map((word, index) => {
    const isLast = index === words.length - 1;
    let result = random() < NUMBER_CHANCE ? String(randomInt(1, 999, random)) : word;

    if (startsSentence) {
      result = capitalize(result);
    }

    startsSentence = isLast || random() < SENTENCE_END_CHANCE;

    if (startsSentence) {
      return result + pick(SENTENCE_ENDINGS, random);
    }

    return random() < COMMA_CHANCE ? `${result},` : result;
  });
};

/** Shuffled sentences, reshuffled and repeated until the text is long enough. */
export const generateSentences = (minLength: number, random: () => number): string => {
  const sentences: string[] = [];
  let length = 0;

  while (length < minLength) {
    for (const sentence of shuffle(SENTENCES, random)) {
      sentences.push(sentence);
      length += sentence.length + 1;
    }
  }

  return sentences.join(' ');
};

/** The text to type for a variant; the same seed always gives the same text. */
export const generateText = (variant: TextVariant, seed: number): string => {
  const random = createRandom(seed);

  switch (variant) {
    case 'words':
      return generateWords(WORD_COUNT, random).join(' ');
    case 'punctuation':
      return addPunctuation(generateWords(WORD_COUNT, random), random).join(' ');
    case 'sentences':
      return generateSentences(MIN_SENTENCES_LENGTH, random);
  }
};

export interface TextWord {
  /** Index of the word's first character in the whole text. */
  start: number;
  /** The word with its trailing space, if any. */
  text: string;
}

/** Splits text into words that keep their trailing space, so the display can wrap between words. */
export const splitIntoWords = (text: string): TextWord[] =>
  [...text.matchAll(/\S+\s*|\s+/g)].map((match) => ({ start: match.index, text: match[0] }));
