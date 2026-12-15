export default function ProgressBar({ value = 0, max = 100, label, showPercent = true, size = 'md' }) {
  const pct = max > 0 ? Math.min(100, Math.round((value / max) * 100)) : 0;
  const h = size === 'sm' ? 'h-1.5' : 'h-2';
  return (
    <div>
      {(label || showPercent) && (
        <div className="mb-1.5 flex items-center justify-between gap-3">
          {label && <span className="text-[0.78rem] text-[var(--text-muted)]">{label}</span>}
          {showPercent && <span className="font-[var(--font-mono)] text-[0.72rem] text-[var(--text-dim)]">{pct}%</span>}
        </div>
      )}
      <div className={`w-full overflow-hidden rounded-full bg-[var(--bg-inset)] ${h}`} role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={label || 'Progress'}>
        <div className="h-full rounded-full bg-[var(--accent)] transition-[width] duration-300" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
