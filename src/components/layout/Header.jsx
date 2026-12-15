import { Menu } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { allNavItems } from '../../data/navigation';

export default function Header({ onOpenMobile }) {
  const { pathname } = useLocation();
  const current = allNavItems.find((i) => i.path === pathname);
  const title = current ? current.label : 'ESP8266 Starter Lab';

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-4 border-b border-[var(--line)] bg-[rgba(11,18,23,0.88)] px-4 backdrop-blur-md sm:px-6">
      <div className="flex min-w-0 items-center gap-3">
        <button
          className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[var(--line)] text-[var(--text-muted)] hover:border-[var(--line-strong)] hover:text-[var(--text)] lg:hidden"
          onClick={onOpenMobile}
          aria-label="Open menu"
        >
          <Menu size={18} />
        </button>
        <div className="min-w-0">
          <p className="truncate font-[var(--font-display)] text-[0.92rem] font-medium text-[var(--text)]">{title}</p>
        </div>
      </div>
      <div className="hidden items-center gap-2 sm:flex">
        <span className="font-[var(--font-mono)] text-[0.68rem] tracking-wide text-[var(--text-dim)]">ESP-12E / NodeMCU</span>
        <span className="h-1 w-1 rounded-full bg-[var(--ok)]" aria-hidden="true"></span>
      </div>
    </header>
  );
}
