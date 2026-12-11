import { act, renderHook } from '@testing-library/react';
import { useSessionState } from '../../src/hooks/useSessionState';

const isNumber = (value: unknown): value is number => typeof value === 'number';

describe('useSessionState', () => {
  it('loads, updates and saves to sessionStorage', () => {
    sessionStorage.setItem('count', '3');
    const { result } = renderHook(() => useSessionState('count', isNumber, 0));

    expect(result.current[0]).toBe(3);
    act(() => result.current[1](4));
    expect(result.current[0]).toBe(4);
    expect(sessionStorage.getItem('count')).toBe('4');
  });
});
