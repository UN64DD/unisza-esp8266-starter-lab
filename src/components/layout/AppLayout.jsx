import { useState, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from '../navigation/Sidebar';
import Header from './Header';
import { useProgress } from '../../hooks/useProgress';

export default function AppLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const { setLastVisited } = useProgress();

  useEffect(() => {
    setLastVisited(location.pathname);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname, setLastVisited]);

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <div className="flex">
        <Sidebar mobileOpen={mobileOpen} onCloseMobile={() => setMobileOpen(false)} />
        <div className="flex min-w-0 flex-1 flex-col">
          <Header onOpenMobile={() => setMobileOpen(true)} />
          <main className="flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
            <div className="mx-auto w-full max-w-[1120px]">
              <Outlet />
            </div>
          </main>
          <footer className="border-t border-[var(--line)] px-4 py-5 sm:px-6 lg:px-8">
            <div className="mx-auto flex w-full max-w-[1120px] flex-col gap-2 text-[0.75rem] text-[var(--text-dim)] sm:flex-row sm:items-center sm:justify-between">
              <p>ESP8266 Starter Lab. An educational resource for CS & SE students.</p>
              <p className="font-[var(--font-mono)]">No account. Progress saved in this browser.</p>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
}
