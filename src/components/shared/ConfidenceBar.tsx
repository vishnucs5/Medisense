interface ConfidenceBarProps {
  value: number; // 0-1
  showLabel?: boolean;
}

export default function ConfidenceBar({ value, showLabel = true }: ConfidenceBarProps) {
  const pct = Math.round(value * 100);
  const color = pct >= 85 ? 'bg-emerald-500' : pct >= 70 ? 'bg-amber-500' : 'bg-red-500';

  return (
    <div className="space-y-1">
      {showLabel && (
        <div className="flex justify-between text-xs text-neutral-500">
          <span>AI Confidence</span>
          <span className="font-mono font-medium">{pct}%</span>
        </div>
      )}
      <div className="h-2 w-full rounded-full bg-neutral-200" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
        <div
          className={`h-2 rounded-full transition-all duration-700 ${color}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
