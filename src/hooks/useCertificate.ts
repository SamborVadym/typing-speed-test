import type { ChangeEvent, FormEvent } from 'react';
import { useCallback, useState } from 'react';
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

/** The "Get certificate" form: names are kept in sessionStorage so the next one is quicker. */
export const useCertificate = (result: TestResult | null) => {
  const [names, setNames] = useSessionState(NAMES_KEY, isCertificateNames, EMPTY_NAMES);
  const [isOpen, setIsOpen] = useState(false);
  const [status, setStatus] = useState<CertificateStatus>('idle');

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
    open,
    close,
    onFirstNameChange,
    onLastNameChange,
    onSubmit,
  };
};

export type Certificate = ReturnType<typeof useCertificate>;
