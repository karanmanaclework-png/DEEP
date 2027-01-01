import { createContext, useContext, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import type { RoleId, ScreenId } from '../types';
import { ROLES } from '../config/roles';
import { useAuth } from './AuthContext';

interface WorkspaceContextValue {
  activeRole: RoleId;
  activeScreen: ScreenId;
  setActiveScreen: (screen: ScreenId) => void;
  switchRole: (role: RoleId) => void;
  toast: string | null;
  showToast: (message: string) => void;
}

const WorkspaceContext = createContext<WorkspaceContextValue | undefined>(undefined);

/**
 * Tracks "which role workspace + which of the 12 screens" is active once a
 * user is logged in. Kept separate from AuthContext so role-switching (used
 * for demoing the prototype across roles) does not get tangled with the
 * authentication/session lifecycle.
 */
export function WorkspaceProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const initialRole: RoleId = user?.role ?? 'industry';

  const [activeRole, setActiveRole] = useState<RoleId>(initialRole);
  const [activeScreen, setActiveScreen] = useState<ScreenId>(ROLES[initialRole].defaultScreen);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast((current) => (current === message ? null : current)), 3200);
  };

  const switchRole = (role: RoleId) => {
    setActiveRole(role);
    setActiveScreen(ROLES[role].defaultScreen);
    showToast(`Switched workspace to ${ROLES[role].label}`);
  };

  const value = useMemo<WorkspaceContextValue>(
    () => ({ activeRole, activeScreen, setActiveScreen, switchRole, toast, showToast }),
    [activeRole, activeScreen, toast]
  );

  return <WorkspaceContext.Provider value={value}>{children}</WorkspaceContext.Provider>;
}

export function useWorkspace(): WorkspaceContextValue {
  const ctx = useContext(WorkspaceContext);
  if (!ctx) throw new Error('useWorkspace must be used within a WorkspaceProvider');
  return ctx;
}
