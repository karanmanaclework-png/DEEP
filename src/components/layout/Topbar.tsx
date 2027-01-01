import { useState } from 'react';
import { ROLES, ROLE_LIST } from '../../config/roles';
import { getIcon } from '../../config/icons';
import { useWorkspace } from '../../context/WorkspaceContext';
import { useAuth } from '../../context/AuthContext';

interface TopbarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onOpenMobileMenu: () => void;
}

/** Top header: search, role switcher, notifications, and session/logout control. */
export function Topbar({ searchQuery, onSearchChange, onOpenMobileMenu }: TopbarProps) {
  const { activeRole, switchRole, showToast } = useWorkspace();
  const { user, logout } = useAuth();
  const [roleMenuOpen, setRoleMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const role = ROLES[activeRole];
  const MenuIcon = getIcon('Menu');
  const SearchIcon = getIcon('Search');
  const ChevronDownIcon = getIcon('ChevronDown');
  const CheckIcon = getIcon('Check');
  const BellIcon = getIcon('Bell');
  const LogOutIcon = getIcon('LogOut');
  const RoleIcon = getIcon(role.iconName);

  return (
    <header className="h-16 bg-white border-b border-slate-200 px-4 lg:px-6 flex items-center justify-between gap-4 sticky top-0 z-20">
      <div className="flex items-center gap-3 flex-1 max-w-md">
        <button
          onClick={onOpenMobileMenu}
          className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100"
          aria-label="Open menu"
        >
          <MenuIcon className="w-5 h-5" />
        </button>
        <div className="relative flex-1">
          <SearchIcon className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search challenges, startups, research..."
            className="w-full pl-9 pr-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/30"
          />
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        <div className="relative">
          <button
            onClick={() => setRoleMenuOpen((v) => !v)}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs sm:text-sm font-medium ${role.badgeClass}`}
          >
            <RoleIcon className="w-4 h-4" />
            <span className="hidden sm:inline">{role.label}</span>
            <ChevronDownIcon className="w-3.5 h-3.5" />
          </button>

          {roleMenuOpen && (
            <div className="absolute right-0 mt-2 w-60 bg-white rounded-xl shadow-xl border border-slate-200 py-1.5 z-40">
              <div className="px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Instant Role Switcher (Demo)
              </div>
              {ROLE_LIST.map((r) => {
                const RIcon = getIcon(r.iconName);
                return (
                  <button
                    key={r.id}
                    onClick={() => {
                      switchRole(r.id);
                      setRoleMenuOpen(false);
                    }}
                    className={`w-full px-3 py-2 text-left text-sm flex items-center gap-2.5 hover:bg-slate-50 ${
                      r.id === activeRole ? 'bg-slate-50 font-semibold' : ''
                    }`}
                  >
                    <RIcon className={`w-4 h-4 ${r.textClass}`} />
                    <span>{r.label}</span>
                    {r.id === activeRole && <CheckIcon className="w-3.5 h-3.5 ml-auto text-slate-500" />}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <button
          onClick={() => showToast('You have 3 unread ecosystem notifications')}
          className="relative p-2 rounded-lg text-slate-600 hover:bg-slate-100"
          aria-label="Notifications"
        >
          <BellIcon className="w-5 h-5" />
          <span className="w-2 h-2 bg-rose-500 rounded-full absolute top-1.5 right-1.5" />
        </button>

        <div className="relative">
          <button
            onClick={() => setUserMenuOpen((v) => !v)}
            className="flex items-center gap-2 pl-1 pr-2 py-1 rounded-lg hover:bg-slate-100"
          >
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold ${role.barClass}`}>
              {user?.avatarInitial ?? 'U'}
            </div>
          </button>
          {userMenuOpen && (
            <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-slate-200 py-2 z-40">
              <div className="px-3 pb-2 border-b border-slate-100">
                <div className="text-sm font-semibold text-slate-900 truncate">{user?.name}</div>
                <div className="text-xs text-slate-500 truncate">{user?.email}</div>
              </div>
              <button
                onClick={logout}
                className="w-full px-3 py-2 text-left text-sm flex items-center gap-2.5 text-rose-600 hover:bg-rose-50 mt-1"
              >
                <LogOutIcon className="w-4 h-4" /> Sign out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
