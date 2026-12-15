import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, BookOpen, Cpu, Download, CircuitBoard, Settings2, Code2,
  ToggleRight, Gauge, Monitor, Wifi, Lightbulb, TrafficCone, Timer, CircleDot,
  SunDim, Binary, Lock, ScreenShare, LayoutGrid, Map, FileCode2, GitBranch,
  Package, Wrench, GraduationCap, X, ChevronDown, ChevronRight
} from 'lucide-react';
import { useState, useMemo } from 'react';
import { navSections } from '../../data/navigation';
import { useProgress } from '../../hooks/useProgress';

const icons = {
  LayoutDashboard, BookOpen, Cpu, Download, CircuitBoard, Settings2, Code2,
  ToggleRight, Gauge, Monitor, Wifi, Lightbulb, TrafficCone, Timer, CircleDot,
  SunDim, Binary, Lock, ScreenShare, LayoutGrid, Map, FileCode2, GitBranch,
  Package, Wrench, GraduationCap,
};

function NavIcon({ name, size = 16 }) {
  const Icon = icons[name] || BookOpen;
  return <Icon size={size} strokeWidth={1.8} aria-hidden="true" />;
}

export default function Sidebar({ mobileOpen, onCloseMobile }) {
  const location = useLocation();
  const { progress } = useProgress();
  const [collapsed, setCollapsed] = useState({});

  const defaultOpen = useMemo(() => {
    const open = {};
    navSections.forEach((section) => {
      const active = section.items.some((it) => it.path === location.pathname);
      // Keep Overview open, and open the section containing the active route.
      open[section.label] = section.label === 'Overview' || active || section.label === 'Getting Started';
    });
    return open;
  }, [location.pathname]);

  const isOpen = (label) => (collapsed[label] === undefined ? defaultOpen[label] : !collapsed[label]);
  const toggle = (label) => setCollapsed((prev) => ({ ...prev, [label]: !(collapsed[label] === undefined ? !defaultOpen[label] : !prev[label]) }));

  const isItemDone = (item) => {
    if (item.moduleId) return !!progress.modules[item.moduleId]?.completed;
    if (item.projectId) return !!progress.projects[item.projectId]?.completed;
    return false;
  };

  const content = (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between gap-3 border-b border-[var(--line)] px-4 py-4">
        <NavLink to="/" className="flex items-center gap-3 no-underline hover:no-underline" onClick={onCloseMobile}>
          <div className="flex h-9 w-9 items-center justify-center rounded-md border border-[var(--line-strong)] bg-[var(--bg-inset)] text-[var(--accent)]">
            <CircuitBoard size={20} strokeWidth={1.6} aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <div className="font-[var(--font-display)] text-[0.95rem] font-semibold tracking-tight text-[var(--text)]">
              ESP8266 Starter Lab
            </div>
            <div className="font-[var(--font-mono)] text-[0.65rem] tracking-wide text-[var(--text-dim)]">
              learn. build. connect.
            </div>
          </div>
        </NavLink>
        <button
          className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[var(--line)] text-[var(--text-muted)] hover:border-[var(--line-strong)] hover:text-[var(--text)] lg:hidden"
          onClick={onCloseMobile}
          aria-label="Close menu"
        >
          <X size={18} />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4" aria-label="Main navigation">
        {navSections.map((section) => {
          const open = isOpen(section.label);
          return (
            <div key={section.label} className="mb-3">
              <button
                className="flex w-full items-center justify-between rounded px-2 py-1.5 text-left font-[var(--font-mono)] text-[0.67rem] uppercase tracking-[0.08em] text-[var(--text-dim)] hover:text-[var(--text-muted)]"
                onClick={() => toggle(section.label)}
                aria-expanded={open}
              >
                <span>{section.label}</span>
                {open ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
              </button>
              {open && (
                <ul className="mt-1 space-y-0.5">
                  {section.items.map((item) => {
                    const done = isItemDone(item);
                    return (
                      <li key={item.path}>
                        <NavLink
                          to={item.path}
                          onClick={onCloseMobile}
                          className={({ isActive }) =>
                            `group flex items-center gap-2.5 rounded-md px-2.5 py-2 text-[0.84rem] no-underline transition-colors hover:no-underline ${
                              isActive
                                ? 'bg-[var(--accent-soft)] text-[var(--accent-strong)]'
                                : 'text-[var(--text-muted)] hover:bg-[rgba(255,255,255,0.03)] hover:text-[var(--text)]'
                            }`
                          }
                          end={item.path === '/'}
                        >
                          <span className="shrink-0 opacity-90"><NavIcon name={item.icon} /></span>
                          <span className="min-w-0 flex-1 truncate">{item.label}</span>
                          {done && <span className="ml-auto h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--ok)]" aria-label="Completed" title="Completed"></span>}
                        </NavLink>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          );
        })}
      </nav>

      <div className="border-t border-[var(--line)] px-4 py-3">
        <p className="text-[0.72rem] leading-relaxed text-[var(--text-dim)]">
          Built for CS & SE students. <span className="text-[var(--text-muted)]">No account needed.</span>
        </p>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop */}
      <aside className="hidden w-[280px] shrink-0 border-r border-[var(--line)] bg-[var(--bg-raised)] lg:block">
        <div className="sticky top-0 h-screen overflow-hidden">{content}</div>
      </aside>

      {/* Mobile drawer */}
      <div className={`fixed inset-0 z-50 lg:hidden ${mobileOpen ? '' : 'invisible pointer-events-none'}`} aria-hidden={!mobileOpen}>
        <div
          className={`absolute inset-0 bg-black/50 transition-opacity duration-200 ${mobileOpen ? 'opacity-100' : 'opacity-0'}`}
          onClick={onCloseMobile}
        />
        <aside
          className={`absolute left-0 top-0 h-full w-[min(300px,85vw)] border-r border-[var(--line)] bg-[var(--bg-raised)] transition-transform duration-200 ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}`}
        >
          {content}
        </aside>
      </div>
    </>
  );
}
