import type { ChangeEvent, ClipboardEvent, KeyboardEvent } from 'react';
import { act, renderHook } from '@testing-library/react';
import { TICK_MS, useTypingTest } from '../../src/hooks/useTypingTest';
import { SETTINGS_KEY } from '../../src/utils/settings';

const change = (value: string) => ({ target: { value } }) as ChangeEvent<HTMLInputElement>;

const typeText = (result: { current: ReturnType<typeof useTypingTest> }, value: string) => {
  act(() => result.current.onChange(change(value)));
};

describe('useTypingTest', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    jest.setSystemTime(1_000_000);
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('starts idle with default settings', () => {
    const { result } = renderHook(() => useTypingTest());

    expect(result.current.status).toBe('idle');
    expect(result.current.settings).toEqual({ duration: 30, variant: 'paragraphs', stopOnError: true });
    expect(result.current.remainingSeconds).toBe(30);
    expect(result.current.text.length).toBeGreaterThan(100);
  });

  it('runs, counts down and finishes when time is up', () => {
    const { result } = renderHook(() => useTypingTest());
    const text = result.current.text;

    typeText(result, text.slice(0, 5));
    expect(result.current.status).toBe('running');

    act(() => jest.advanceTimersByTime(10_000));
    expect(result.current.remainingSeconds).toBe(20);
    expect(result.current.stats.wpm).toBe(6);

    act(() => jest.advanceTimersByTime(20_000 + TICK_MS));
    expect(result.current.status).toBe('finished');
    expect(result.current.history).toHaveLength(1);
    expect(result.current.history[0]).toMatchObject({ wpm: 2, accuracy: 100, duration: 30 });
  });

  it('finishes early when the whole text is typed and records once', () => {
    const { result, rerender } = renderHook(() => useTypingTest());

    typeText(result, result.current.text);
    expect(result.current.status).toBe('finished');
    rerender();
    expect(result.current.history).toHaveLength(1);
  });

  it('restarts with the same text or a new one', () => {
    const random = jest.spyOn(Math, 'random');
    random.mockReturnValue(0.1);
    const { result } = renderHook(() => useTypingTest());
    const text = result.current.text;

    typeText(result, 'x');
    act(() => result.current.restart());
    expect(result.current.status).toBe('idle');
    expect(result.current.typed).toBe('');
    expect(result.current.text).toBe(text);

    random.mockReturnValue(0.9);
    act(() => result.current.newText());
    expect(result.current.text).not.toBe(text);
    random.mockRestore();
  });

  it('changes duration and text variant and keeps them in sessionStorage', () => {
    const { result } = renderHook(() => useTypingTest());

    typeText(result, 'x');
    act(() => result.current.selectDuration(45));
    expect(result.current.status).toBe('idle');
    expect(result.current.remainingSeconds).toBe(45);

    act(() => result.current.selectVariant('paragraphs'));
    expect(result.current.settings).toEqual({
      duration: 45,
      variant: 'paragraphs',
      stopOnError: true,
    });
    expect(result.current.paragraphStarts.length).toBeGreaterThan(0);
    expect(result.current.text).toMatch(/^[A-Z]/);
    expect(JSON.parse(sessionStorage.getItem(SETTINGS_KEY) ?? '{}')).toEqual({
      duration: 45,
      variant: 'paragraphs',
      stopOnError: true,
    });
  });

  it('stops on a wrong letter, or lets you go on when the option is off', () => {
    const { result } = renderHook(() => useTypingTest());
    const text = result.current.text;
    const wrong = text[1] === 'x' ? 'y' : 'x';

    typeText(result, `${text[0]}${wrong}`);
    expect(result.current.typed).toBe(text[0]);
    expect(result.current.hasError).toBe(true);
    expect(result.current.stats.accuracy).toBe(50);

    typeText(result, text.slice(0, 2));
    expect(result.current.typed).toBe(text.slice(0, 2));
    expect(result.current.hasError).toBe(false);

    act(() => result.current.toggleStopOnError());
    expect(result.current.settings.stopOnError).toBe(false);
    expect(result.current.status).toBe('idle');

    typeText(result, `${text[0]}${wrong}`);
    expect(result.current.typed).toBe(`${text[0]}${wrong}`);
    expect(result.current.hasError).toBe(false);
  });

  it('blocks cursor keys and paste', () => {
    const { result } = renderHook(() => useTypingTest());
    const arrow = { key: 'ArrowLeft', preventDefault: jest.fn() };
    const letter = { key: 'a', preventDefault: jest.fn() };
    const paste = { preventDefault: jest.fn() };

    result.current.onKeyDown(arrow as unknown as KeyboardEvent<HTMLInputElement>);
    result.current.onKeyDown(letter as unknown as KeyboardEvent<HTMLInputElement>);
    result.current.onPaste(paste as unknown as ClipboardEvent<HTMLInputElement>);

    expect(arrow.preventDefault).toHaveBeenCalled();
    expect(letter.preventDefault).not.toHaveBeenCalled();
    expect(paste.preventDefault).toHaveBeenCalled();
  });
});
