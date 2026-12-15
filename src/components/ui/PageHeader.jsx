export function StatCard({ label, value, note, icon }) {
  return (
    <div className="panel p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="label-mono mb-2">{label}</p>
          <p className="font-[var(--font-display)] text-2xl font-semibold tracking-tight text-[var(--text)]">{value}</p>
          {note && <p className="mt-1.5 text-[0.78rem] text-[var(--text-muted)]">{note}</p>}
        </div>
        {icon && <div className="text-[var(--accent)] opacity-80">{icon}</div>}
      </div>
    </div>
  );
}

export function PageHeader({ eyebrow, title, lead, children }) {
  return (
    <div className="mb-8 border-b border-[var(--line)] pb-6">
      {eyebrow && <p className="label-mono mb-3 text-[var(--accent)]">{eyebrow}</p>}
      <h1 className="max-w-3xl text-[clamp(1.75rem,4vw,2.6rem)] font-semibold tracking-tight">{title}</h1>
      {lead && <p className="mt-3 max-w-2xl text-[0.98rem] leading-7 text-[var(--text-muted)]">{lead}</p>}
      {children && <div className="mt-5">{children}</div>}
    </div>
  );
}

export function SectionCard({ title, kicker, children, className = '' }) {
  return (
    <section className={`panel p-5 sm:p-6 ${className}`}>
      {(kicker || title) && (
        <div className="mb-4">
          {kicker && <p className="label-mono mb-2 text-[var(--accent)]">{kicker}</p>}
          {title && <h2 className="text-[1.15rem] font-semibold">{title}</h2>}
        </div>
      )}
      {children}
    </section>
  );
}
