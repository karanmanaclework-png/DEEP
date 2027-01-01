import { useState } from 'react';
import type { ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';
import { Toast } from '../ui/Toast';
import { useWorkspace } from '../../context/WorkspaceContext';
import { getIcon } from '../../config/icons';

interface AppShellProps {
  children: ReactNode;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  totalUnread: number;
}

/** Shared chrome (sidebar + topbar + footer + toast) wrapping every screen after login, with an animated screen transition. */
export function AppShell({ children, searchQuery, onSearchChange, totalUnread }: AppShellProps) {
  const { toast, activeScreen } = useWorkspace();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const AlertIcon = getIcon('AlertCircle');

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      <Toast message={toast} />

      <div className="flex flex-1 overflow-hidden">
        <Sidebar
          mobileOpen={mobileMenuOpen}
          onCloseMobile={() => setMobileMenuOpen(false)}
          totalUnread={totalUnread}
        />

        <div className="flex-1 flex flex-col min-w-0">
          <Topbar
            searchQuery={searchQuery}
            onSearchChange={onSearchChange}
            onOpenMobileMenu={() => setMobileMenuOpen(true)}
          />

          <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeScreen}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              >
                {children}
              </motion.div>
            </AnimatePresence>
          </main>

          <footer className="bg-white border-t border-slate-200 px-6 py-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
            <span>DEEP / IVDP — Innovation Value Digital Platform</span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-200 font-medium">
              <AlertIcon className="w-3.5 h-3.5" /> Illustrative dummy data • Ready for API integration
            </span>
          </footer>
        </div>
      </div>
    </div>
  );
}
