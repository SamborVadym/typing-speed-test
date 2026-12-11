import { applyInput, initialTypingState, type TypingState } from './typing';

export type SessionStatus = 'idle' | 'running' | 'finished';

export interface TestSession {
  status: SessionStatus;
  typing: TypingState;
  startedAt: number | null;
  endedAt: number | null;
}

export const createSession = (): TestSession => ({
  status: 'idle',
  typing: initialTypingState,
  startedAt: null,
  endedAt: null,
});

const finishAt = (session: TestSession, endedAt: number): TestSession => ({
  ...session,
  status: 'finished',
  endedAt,
});

const isTimeUp = (startedAt: number, now: number, durationMs: number): boolean =>
  now - startedAt >= durationMs;

/** Handles a change of the input. The first change starts the timer. */
export const handleInput = (
  session: TestSession,
  target: string,
  value: string,
  now: number,
  durationMs: number,
  stopOnError = false,
): TestSession => {
  if (session.status === 'finished') {
    return session;
  }

  const startedAt = session.startedAt ?? now;

  if (isTimeUp(startedAt, now, durationMs)) {
    return finishAt(session, startedAt + durationMs);
  }

  const typing = applyInput(session.typing, target, value, stopOnError);
  const running: TestSession = { ...session, status: 'running', typing, startedAt };

  return typing.typed.length >= target.length ? finishAt(running, now) : running;
};

/** Finishes a running test once its time is up. */
export const handleTick = (session: TestSession, now: number, durationMs: number): TestSession =>
  session.status === 'running' &&
  session.startedAt !== null &&
  isTimeUp(session.startedAt, now, durationMs)
    ? finishAt(session, session.startedAt + durationMs)
    : session;

export const getElapsedMs = (session: TestSession, now: number): number =>
  session.startedAt === null ? 0 : (session.endedAt ?? now) - session.startedAt;

export const getRemainingSeconds = (
  session: TestSession,
  now: number,
  durationMs: number,
): number => Math.max(0, Math.ceil((durationMs - getElapsedMs(session, now)) / 1000));
