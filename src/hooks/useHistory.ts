import { useCallback, useMemo } from 'react';
import {
  addResult,
  getBestResult,
  HISTORY_KEY,
  isHistory,
  isNewBest,
  type TestResult,
} from '../utils/history';
import { useSessionState } from './useSessionState';

const EMPTY_HISTORY: TestResult[] = [];

export const useHistory = () => {
  const [history, setHistory] = useSessionState(HISTORY_KEY, isHistory, EMPTY_HISTORY);
  const best = useMemo(() => getBestResult(history), [history]);

  const record = useCallback(
    (result: TestResult) => setHistory(addResult(history, result)),
    [history, setHistory],
  );

  return { history, best, isNewBest: isNewBest(history), record };
};
