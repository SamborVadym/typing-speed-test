import type { ChangeEvent, ClipboardEvent, KeyboardEvent } from 'react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { buildChartLayout, buildChartPoints } from '../utils/chart';
import { buildKeyHeat } from '../utils/keyboard';
import { isRestartShortcut } from '../utils/shortcuts';
import { buildPracticeText, missedKeys, missedWords } from '../utils/mistakes';
import { newSeed } from '../utils/random';
import {
  createSession,
  getElapsedMs,
  getRemainingSeconds,
  handleInput,
  handleTick,
  type TestSession,
} from '../utils/session';
import {
  defaultSettings,
  isSettings,
  SETTINGS_KEY,
  type Duration,
} from '../utils/settings';
import { computeStats } from '../utils/stats';
import { generateText, type TextVariant } from '../utils/text';
import { useHistory } from './useHistory';
import { useSessionState } from './useSessionState';

export const TICK_MS = 100;

/** Keys that would move the cursor inside the hidden input and break the comparison. */
const BLOCKED_KEYS = new Set(['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End']);

export const useTypingTest = () => {
  const [settings, setSettings] = useSessionState(SETTINGS_KEY, isSettings, defaultSettings);
  const [seed, setSeed] = useState(newSeed);
  const [session, setSession] = useState<TestSession>(createSession);
  /** Words to practise after a test; null for a normal text. */
  const [practiceWords, setPracticeWords] = useState<readonly string[] | null>(null);
  const [now, setNow] = useState(() => Date.now());
  const { history, best, isNewBest, record } = useHistory();
  const inputRef = useRef<HTMLInputElement>(null);
  const recordedRef = useRef<TestSession | null>(null);

  const durationMs = settings.duration * 1000;
  const { text, paragraphStarts } = useMemo(
    () =>
      practiceWords === null
        ? generateText(settings.variant, seed)
        : { text: buildPracticeText(practiceWords, seed), paragraphStarts: [] },
    [practiceWords, settings.variant, seed],
  );
  const isPractice = practiceWords !== null;
  const isRunning = session.status === 'running';
  const isFinished = session.status === 'finished';
  const { errorIndexes } = session.typing;
  const missed = useMemo(
    () => ({
      words: missedWords(text, errorIndexes),
      keys: missedKeys(text, errorIndexes),
      keyHeat: buildKeyHeat(text, errorIndexes),
    }),
    [text, errorIndexes],
  );

  useEffect(() => {
    if (!isRunning) {
      return undefined;
    }

    const timer = setInterval(() => {
      const time = Date.now();
      setNow(time);
      setSession((current) => handleTick(current, time, durationMs));
    }, TICK_MS);

    return () => clearInterval(timer);
  }, [isRunning, durationMs]);

  const stats = useMemo(
    () => computeStats(text, session.typing, getElapsedMs(session, now)),
    [text, session, now],
  );

  const chart = useMemo(
    () => (isFinished ? buildChartLayout(buildChartPoints(session.timeline, stats.elapsedMs)) : null),
    [isFinished, session.timeline, stats.elapsedMs],
  );

  useEffect(() => {
    // Practice texts are made of your own mistakes, so they don't count as results.
    if (!isFinished || isPractice || recordedRef.current === session) {
      return;
    }

    recordedRef.current = session;
    record({
      wpm: stats.wpm,
      rawWpm: stats.rawWpm,
      accuracy: stats.accuracy,
      duration: settings.duration,
      variant: settings.variant,
      finishedAt: session.endedAt ?? Date.now(),
    });
  }, [isFinished, isPractice, session, stats, settings, record]);

  useEffect(() => {
    if (session.status === 'idle') {
      inputRef.current?.focus();
    }
  }, [session.status]);

  const onChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      const time = Date.now();
      const { value } = event.target;
      setNow(time);
      setSession((current) =>
        handleInput(current, text, value, time, durationMs, settings.stopOnError),
      );
    },
    [text, durationMs, settings.stopOnError],
  );

  const onKeyDown = useCallback((event: KeyboardEvent<HTMLInputElement>) => {
    if (BLOCKED_KEYS.has(event.key)) {
      event.preventDefault();
    }
  }, []);

  const onPaste = useCallback((event: ClipboardEvent<HTMLInputElement>) => {
    event.preventDefault();
  }, []);

  /** Same text again, from the start. */
  const restart = useCallback(() => {
    setSession(createSession());
    inputRef.current?.focus();
  }, []);

  /** A new random text, from the start. Also leaves practice. */
  const newText = useCallback(() => {
    setPracticeWords(null);
    setSeed(newSeed());
    setSession(createSession());
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    const onWindowKeyDown = (event: globalThis.KeyboardEvent) => {
      if (isRestartShortcut(event.key, event.target)) {
        event.preventDefault();
        restart();
      }
    };

    window.addEventListener('keydown', onWindowKeyDown);
    return () => window.removeEventListener('keydown', onWindowKeyDown);
  }, [restart]);

  const selectDuration = useCallback(
    (duration: Duration) => {
      setSettings({ ...settings, duration });
      setSession(createSession());
      inputRef.current?.focus();
    },
    [settings, setSettings],
  );

  const selectVariant = useCallback(
    (variant: TextVariant) => {
      setSettings({ ...settings, variant });
      setPracticeWords(null);
      setSeed(newSeed());
      setSession(createSession());
      inputRef.current?.focus();
    },
    [settings, setSettings],
  );

  const toggleStopOnError = useCallback(() => {
    setSettings({ ...settings, stopOnError: !settings.stopOnError });
    setSession(createSession());
    inputRef.current?.focus();
  }, [settings, setSettings]);

  /** A new text made of the words you got wrong in this test. */
  const practiceMissedWords = useCallback(() => {
    setPracticeWords(missed.words.map(({ word }) => word));
    setSeed(newSeed());
    setSession(createSession());
    inputRef.current?.focus();
  }, [missed.words]);

  return {
    settings,
    isPractice,
    text,
    paragraphStarts,
    typed: session.typing.typed,
    hasError: session.typing.hasError,
    mistakes: session.typing.mistakes,
    errorIndexes,
    missedWords: missed.words,
    missedKeys: missed.keys,
    keyHeat: missed.keyHeat,
    chart,
    status: session.status,
    stats,
    remainingSeconds: getRemainingSeconds(session, now, durationMs),
    history,
    best,
    isNewBest: isNewBest && !isPractice,
    lastResult: isFinished && !isPractice ? (history[0] ?? null) : null,
    inputRef,
    onChange,
    onKeyDown,
    onPaste,
    restart,
    newText,
    selectDuration,
    selectVariant,
    toggleStopOnError,
    practiceMissedWords,
  };
};

export type TypingTest = ReturnType<typeof useTypingTest>;
