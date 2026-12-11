import type { ChangeEvent, FormEvent } from 'react';
import { act, renderHook } from '@testing-library/react';
import { NAMES_KEY, useCertificate } from '../../src/hooks/useCertificate';
import { downloadCertificatePdf } from '../../src/utils/certificatePdf';
import { makeResult } from '../test-utils/fixtures';

jest.mock('../../src/utils/certificatePdf', () => ({ downloadCertificatePdf: jest.fn() }));

const download = jest.mocked(downloadCertificatePdf);
const change = (value: string) => ({ target: { value } }) as ChangeEvent<HTMLInputElement>;
const submitEvent = () => ({ preventDefault: jest.fn() }) as unknown as FormEvent<HTMLFormElement>;

describe('useCertificate', () => {
  beforeEach(() => download.mockReset());

  it('opens, fills and remembers names', () => {
    const { result } = renderHook(() => useCertificate(makeResult()));
    expect(result.current.isOpen).toBe(false);

    act(() => result.current.open());
    act(() => result.current.onFirstNameChange(change('Vadym')));
    expect(result.current.canSubmit).toBe(false);
    act(() => result.current.onLastNameChange(change('Sambor')));

    expect(result.current.isOpen).toBe(true);
    expect(result.current.canSubmit).toBe(true);
    expect(result.current.showNameHint).toBe(false);

    act(() => result.current.onLastNameChange(change('Самбор')));
    expect(result.current.showNameHint).toBe(true);
    expect(result.current.canSubmit).toBe(false);
    act(() => result.current.onLastNameChange(change('Sambor')));
    expect(JSON.parse(sessionStorage.getItem(NAMES_KEY) ?? '{}')).toEqual({
      firstName: 'Vadym',
      lastName: 'Sambor',
    });

    act(() => result.current.close());
    expect(result.current.isOpen).toBe(false);
  });

  it('downloads the PDF for the result', async () => {
    sessionStorage.setItem(NAMES_KEY, JSON.stringify({ firstName: 'Vadym', lastName: 'Sambor' }));
    download.mockResolvedValue();
    const { result } = renderHook(() => useCertificate(makeResult({ wpm: 70 })));
    const event = submitEvent();
    act(() => result.current.open());

    await act(() => result.current.onSubmit(event));

    expect(event.preventDefault).toHaveBeenCalled();
    expect(download).toHaveBeenCalledWith(
      expect.objectContaining({ fullName: 'Vadym Sambor', wpm: 70 }),
    );
    expect(result.current.status).toBe('idle');
    expect(result.current.isOpen).toBe(false);
  });

  it('shows an error when the PDF fails, and clears it on close', async () => {
    sessionStorage.setItem(NAMES_KEY, JSON.stringify({ firstName: 'A', lastName: 'B' }));
    download.mockRejectedValue(new Error('no canvas'));
    const { result } = renderHook(() => useCertificate(makeResult()));
    act(() => result.current.open());

    await act(() => result.current.onSubmit(submitEvent()));
    expect(result.current.status).toBe('error');
    expect(result.current.isOpen).toBe(true);

    act(() => result.current.close());
    expect(result.current.status).toBe('idle');
  });

  it('does nothing without a result or names', async () => {
    const { result } = renderHook(() => useCertificate(null));

    await act(() => result.current.onSubmit(submitEvent()));
    expect(download).not.toHaveBeenCalled();
  });
});
