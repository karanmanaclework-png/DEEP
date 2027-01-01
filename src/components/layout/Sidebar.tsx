import { motion, AnimatePresence } from 'framer-motion';
import { ROLES } from '../../config/roles';
import { NAV_ITEMS, ROLE_SCREEN_MAP } from '../../config/navigation';
import { getIcon } from '../../config/icons';
import { useWorkspace } from '../../context/WorkspaceContext';
import type { Conversation } from '../../types';

interface SidebarProps {
  mobileOpen: boolean;
  onCloseMobile: () => void;
  totalUnread: number;
}

const listVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.035 } },
};

const itemVariants = {
  hidden: { opacity: 0, x: -10 },
  show: { opacity: 1, x: 0, transition: { duration: 0.25 } },
};

/** Left navigation rail: role-scoped list of the connected screens, with a staggered entrance and active-item highlight. */
export function Sidebar({ mobileOpen, onCloseMobile, totalUnread }: SidebarProps) {
  const { activeRole, activeScreen, setActiveScreen } = useWorkspace();
  const role = ROLES[activeRole];
  const XIcon = getIcon('X');

  const allowedScreens = ROLE_SCREEN_MAP[activeRole] ?? NAV_ITEMS.map((n) => n.id);
  const visibleNavItems = NAV_ITEMS.filter((item) => allowedScreens.includes(item.id));

  return (
    <>
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/40 z-30 lg:hidden"
            onClick={onCloseMobile}
          />
        )}
      </AnimatePresence>

      <aside
        className={`fixed lg:static inset-y-0 left-0 z-40 w-64 bg-slate-950 text-slate-200 flex flex-col transition-transform duration-200 ease-in-out ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="h-16 px-5 flex items-center justify-between border-b border-slate-800/80">
          <button onClick={() => setActiveScreen('landing')} className="flex items-center gap-2.5 text-left">
            <motion.div
              key={role.id}
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.25 }}
              className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-white ${role.barClass}`}
            >
              D
            </motion.div>
            <div>
              <div className="font-bold text-sm tracking-tight text-white">DEEP / IVDP</div>
              <div className="text-[10px] uppercase tracking-wider text-slate-400">Innovation Platform</div>
            </div>
          </button>
          <button onClick={onCloseMobile} className="lg:hidden p-1 text-slate-400 hover:text-white" aria-label="Close menu">
            <XIcon className="w-5 h-5" />
          </button>
        </div>

        <motion.div
          className="px-3 py-4 flex-1 overflow-y-auto space-y-1"
          variants={listVariants}
          initial="hidden"
          animate="show"
        >
          <div className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
            {visibleNavItems.length} Connected Screens
          </div>
          {visibleNavItems.map((item) => {
            const Icon = getIcon(item.iconName);
            const isActive = activeScreen === item.id;
            return (
              <motion.button
                key={item.id}
                variants={itemVariants}
                onClick={() => {
                  setActiveScreen(item.id);
                  onCloseMobile();
                }}
                className={`relative w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive ? `${role.btnClass} shadow-sm` : 'text-slate-400 hover:text-white hover:bg-slate-800/70'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{item.label}</span>
                {item.id === 'messages' && totalUnread > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="ml-auto bg-rose-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full"
                  >
                    {totalUnread}
                  </motion.span>
                )}
              </motion.button>
            );
          })}
        </motion.div>

        <div className="p-4 border-t border-slate-800/80 text-xs text-slate-400">
          <div className="font-medium text-slate-200 truncate">{role.org}</div>
          <div className="flex items-center gap-1.5 mt-1">
            <span className={`w-2 h-2 rounded-full ${role.barClass}`} />
            <span>{role.label} Mode</span>
          </div>
        </div>
      </aside>
    </>
  );
}

export type { Conversation };
