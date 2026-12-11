import {
  createSession,
  getElapsedMs,
  getRemainingSeconds,
  handleInput,
  handleTick,
} from '../../src/utils/session';

const DURATION = 15_000;

describe('session', () => {
  it('starts on the first input', () => {
    const session = handleInput(createSession(), 'abc', 'a', 1000, DURATION);

    expect(session.status).toBe('running');
    expect(session.startedAt).toBe(1000);
    expect(session.typing.typed).toBe('a');
  });

  it('keeps the start time on later input', () => {
    const first = handleInput(createSession(), 'abc', 'a', 1000, DURATION);
    const second = handleInput(first, 'abc', 'ab', 2000, DURATION);

    expect(second.startedAt).toBe(1000);
    expect(second.typing.typed).toBe('ab');
    expect(second.timeline).toEqual([
      { at: 0, correctChars: 1, mistakes: 0 },
      { at: 1000, correctChars: 2, mistakes: 0 },
    ]);
  });

  it('finishes when the whole text is typed', () => {
    const first = handleInput(createSession(), 'ab', 'a', 1000, DURATION);
    const done = handleInput(first, 'ab', 'ab', 3000, DURATION);

    expect(done.status).toBe('finished');
    expect(done.endedAt).toBe(3000);
    expect(handleInput(done, 'ab', 'a', 4000, DURATION)).toBe(done);
  });

  it('ignores input that arrives after the time is up', () => {
    const first = handleInput(createSession(), 'abc', 'a', 1000, DURATION);
    const late = handleInput(first, 'abc', 'ab', 1000 + DURATION + 50, DURATION);

    expect(late.status).toBe('finished');
    expect(late.endedAt).toBe(1000 + DURATION);
    expect(late.typing.typed).toBe('a');
  });

  it('finishes on a tick once time is up', () => {
    const idle = createSession();
    expect(handleTick(idle, 99_999, DURATION)).toBe(idle);

    const running = handleInput(idle, 'abc', 'a', 1000, DURATION);
    expect(handleTick(running, 5000, DURATION)).toBe(running);

    const finished = handleTick(running, 1000 + DURATION, DURATION);
    expect(finished.status).toBe('finished');
    expect(finished.endedAt).toBe(1000 + DURATION);
  });

  it('reports elapsed and remaining time', () => {
    const idle = createSession();
    expect(getElapsedMs(idle, 5000)).toBe(0);
    expect(getRemainingSeconds(idle, 5000, DURATION)).toBe(15);

    const running = handleInput(idle, 'abc', 'a', 1000, DURATION);
    expect(getElapsedMs(running, 3500)).toBe(2500);
    expect(getRemainingSeconds(running, 3500, DURATION)).toBe(13);

    const finished = handleTick(running, 20_000, DURATION);
    expect(getElapsedMs(finished, 99_000)).toBe(DURATION);
    expect(getRemainingSeconds(finished, 99_000, DURATION)).toBe(0);
  });
});
