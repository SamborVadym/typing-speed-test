interface LiveStatsProps {
  remainingSeconds: number;
  wpm: number;
  accuracy: number;
}

export const LiveStats = ({ remainingSeconds, wpm, accuracy }: LiveStatsProps) => (
  <dl className="flex gap-8 text-2xl font-semibold text-amber-400">
    <div>
      <dt className="text-xs font-normal uppercase tracking-wide text-slate-500">Time</dt>
      <dd aria-label="Time left">{remainingSeconds}</dd>
    </div>
    <div>
      <dt className="text-xs font-normal uppercase tracking-wide text-slate-500">WPM</dt>
      <dd aria-label="Live WPM">{wpm}</dd>
    </div>
    <div>
      <dt className="text-xs font-normal uppercase tracking-wide text-slate-500">Accuracy</dt>
      <dd aria-label="Live accuracy">{accuracy}%</dd>
    </div>
  </dl>
);
