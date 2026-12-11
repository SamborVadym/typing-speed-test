import type { ChangeEvent, FormEvent, KeyboardEvent, MouseEvent } from 'react';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  buildCertificate,
  hasInvalidNameCharacters,
  isCertificateNames,
  isValidName,
  type CertificateNames,
} from '../utils/certificate';
import { downloadCertificatePdf } from '../utils/certificatePdf';
import type { TestResult } from '../utils/history';
import { useSessionState } from './useSessionState';

export const NAMES_KEY = 'typing-speed-test:certificate-names';

const EMPTY_NAMES: CertificateNames = { firstName: '', lastName: '' };

export type CertificateStatus = 'idle' | 'generating' | 'error';

/**
 * The "Get certificate" modal: names are kept in sessionStorage so the next one is quicker.
 * Focus moves to the first field on open and back to the button on close.
 */
export const useCertificate = (result: TestResult | null) => {
  const [names, setNames] = useSessionState(NAMES_KEY, isCertificateNames, EMPTY_NAMES);
  const [isOpen, setIsOpen] = useState(false);
  const [status, setStatus] = useState<CertificateStatus>('idle');
  const openButtonRef = useRef<HTMLButtonElement>(null);
  const firstInputRef = useRef<HTMLInputElement>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (isOpen) {
      firstInputRef.current?.focus();
    } else if (wasOpenRef.current) {
      openButtonRef.current?.focus();
    }

    wasOpenRef.current = isOpen;
  }, [isOpen]);

  const canSubmit =
    result !== null &&
    status !== 'generating' &&
    isValidName(names.firstName) &&
    isValidName(names.lastName);

  const open = useCallback(() => setIsOpen(true), []);

  const close = useCallback(() => {
    setIsOpen(false);
    setStatus('idle');
  }, []);

  const onDialogKeyDown = useCallback(
    (event: KeyboardEvent<HTMLDivElement>) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        close();
      }
    },
    [close],
  );

  /** A click on the dimmed backdrop (not inside the dialog) closes it. */
  const onBackdropClick = useCallback(
    (event: MouseEvent<HTMLDivElement>) => {
      if (event.target === event.currentTarget) {
        close();
      }
    },
    [close],
  );

  const onFirstNameChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => setNames({ ...names, firstName: event.target.value }),
    [names, setNames],
  );

  const onLastNameChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => setNames({ ...names, lastName: event.target.value }),
    [names, setNames],
  );

  const onSubmit = useCallback(
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();

      if (!canSubmit) {
        return;
      }

      setStatus('generating');

      try {
        await downloadCertificatePdf(buildCertificate(names, result));
        setStatus('idle');
      } catch {
        setStatus('error');
      }
    },
    [canSubmit, names, result],
  );

  const showNameHint =
    hasInvalidNameCharacters(names.firstName) || hasInvalidNameCharacters(names.lastName);

  return {
    isOpen,
    showNameHint,
    names,
    status,
    canSubmit,
    openButtonRef,
    firstInputRef,
    open,
    close,
    onDialogKeyDown,
    onBackdropClick,
    onFirstNameChange,
    onLastNameChange,
    onSubmit,
  };
};

export type Certificate = ReturnType<typeof useCertificate>;
