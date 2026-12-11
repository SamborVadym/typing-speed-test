import type { TestResult } from '../../src/utils/history';

export const makeResult = (overrides: Partial<TestResult> = {}): TestResult => ({
  wpm: 50,
  rawWpm: 55,
  accuracy: 95,
  duration: 30,
  variant: 'paragraphs',
  finishedAt: 1_700_000_000_000,
  ...overrides,
});
