
interface ProgressBarProps {
  percent: number;
  colorClass?: string;
  heightClass?: string;
  trackClass?: string;
}

/** Thin animated progress bar used for pipeline stages, readiness scores, milestone progress. */
export function ProgressBar({
  percent,
  colorClass = 'bg-blue-600',
  heightClass = 'h-2',
  trackClass = 'bg-slate-100',
}: ProgressBarProps) {
  const clamped = Math.max(0, Math.min(100, percent));
  return (
    <div className={`${heightClass} w-full ${trackClass} rounded-full overflow-hidden`}>
      <div
        className={`h-full ${colorClass} transition-all duration-300`}
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}
