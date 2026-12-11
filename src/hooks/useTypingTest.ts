import type { ChangeEvent, ClipboardEvent, KeyboardEvent } from 'react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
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
  const [now, setNow] = useState(() => Date.now());
  const { history, best, isNewBest, record } = useHistory();
  const inputRef = useRef<HTMLInputElement>(null);
  const recordedRef = useRef<TestSession | null>(null);

  const durationMs = settings.duration * 1000;
  const { text, paragraphStarts } = useMemo(
    () => generateText(settings.variant, seed),
    [settings.variant, seed],
  );
  const isRunning = session.status === 'running';
  const isFinished = session.status === 'finished';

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

  useEffect(() => {
    if (!isFinished || recordedRef.current === session) {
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
  }, [isFinished, session, stats, settings, record]);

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

  /** A new random text, from the start. */
  const newText = useCallback(() => {
    setSeed(newSeed());
    setSession(createSession());
    inputRef.current?.focus();
  }, []);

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

  return {
    settings,
    text,
    paragraphStarts,
    typed: session.typing.typed,
    hasError: session.typing.hasError,
    errorIndexes: session.typing.errorIndexes,
    status: session.status,
    stats,
    remainingSeconds: getRemainingSeconds(session, now, durationMs),
    history,
    best,
    isNewBest,
    lastResult: isFinished ? (history[0] ?? null) : null,
    inputRef,
    onChange,
    onKeyDown,
    onPaste,
    restart,
    newText,
    selectDuration,
    selectVariant,
    toggleStopOnError,
  };
};

export type TypingTest = ReturnType<typeof useTypingTest>;
