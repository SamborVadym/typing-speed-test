interface ControlsProps {
  onRestart: () => void;
  onNewText: () => void;
}

export const Controls = ({ onRestart, onNewText }: ControlsProps) => (
  <div className="flex flex-wrap items-center justify-center gap-3">
    <button
      type="button"
      onClick={onRestart}
      className="rounded-md bg-slate-700 px-4 py-2 text-sm font-medium text-slate-100 hover:bg-slate-600 focus:outline-2 focus:outline-amber-400"
    >
      Restart
    </button>
    <button
      type="button"
      onClick={onNewText}
      className="rounded-md bg-slate-700 px-4 py-2 text-sm font-medium text-slate-100 hover:bg-slate-600 focus:outline-2 focus:outline-amber-400"
    >
      New text
    </button>
    <p className="self-center text-xs text-slate-500">Tip: press Tab, then Enter to restart.</p>
  </div>
);
