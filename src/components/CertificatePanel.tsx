import type { Certificate } from '../hooks/useCertificate';
import { NAME_MAX_LENGTH } from '../utils/certificate';

type CertificatePanelProps = Certificate;

const inputClassName =
  'w-full rounded-md border border-slate-600 bg-slate-800 px-3 py-2 text-slate-100 focus:border-amber-400 focus:outline-none';

export const CertificatePanel = ({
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
}: CertificatePanelProps) => {
  if (!isOpen) {
    return (
      <button
        type="button"
        onClick={open}
        className="self-start rounded-md bg-amber-400 px-4 py-2 text-sm font-semibold text-slate-900 hover:bg-amber-300"
      >
        Get certificate
      </button>
    );
  }

  return (
    <form
      aria-label="Certificate"
      onSubmit={onSubmit}
      className="flex max-w-md flex-col gap-3 rounded-lg bg-slate-800/60 p-4"
    >
      <p className="text-sm text-slate-400">
        Your name, in English letters, goes on a PDF certificate with this result. It stays in this browser tab and is
        not sent anywhere.
      </p>
      <label className="flex flex-col gap-1 text-sm text-slate-300">
        First name
        <input
          value={names.firstName}
          onChange={onFirstNameChange}
          maxLength={NAME_MAX_LENGTH}
          className={inputClassName}
        />
      </label>
      <label className="flex flex-col gap-1 text-sm text-slate-300">
        Last name
        <input
          value={names.lastName}
          onChange={onLastNameChange}
          maxLength={NAME_MAX_LENGTH}
          className={inputClassName}
        />
      </label>
      {showNameHint && (
        <p className="text-sm text-amber-300">Please use English letters, e.g. Vadym Sambor.</p>
      )}
      {status === 'error' && (
        <p role="alert" className="text-sm text-rose-400">
          The PDF could not be created. Please try again.
        </p>
      )}
      <div className="flex gap-3">
        <button
          type="submit"
          disabled={!canSubmit}
          className="rounded-md bg-amber-400 px-4 py-2 text-sm font-semibold text-slate-900 hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {status === 'generating' ? 'Creating PDF…' : 'Download PDF'}
        </button>
        <button
          type="button"
          onClick={close}
          className="rounded-md px-4 py-2 text-sm text-slate-400 hover:text-slate-100"
        >
          Cancel
        </button>
      </div>
    </form>
  );
};
