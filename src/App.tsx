import React, { useEffect, useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { WorkspaceProvider, useWorkspace } from './context/WorkspaceContext';
import { AppShell } from './components/layout/AppShell';
import { LoginPage } from './pages/LoginPage';
import { HomePage } from './pages/HomePage';
import { IndustryDashboardPage } from './pages/IndustryDashboardPage';
import { ProblemBuilderPage } from './pages/ProblemBuilderPage';
import { MatchingPage } from './pages/MatchingPage';
import { ChallengesPage } from './pages/ChallengesPage';
import { MeetingsPage } from './pages/MeetingsPage';
import { StartupDashboardPage } from './pages/StartupDashboardPage';
import { MentorDashboardPage } from './pages/MentorDashboardPage';
import { MsmeDashboardPage } from './pages/MsmeDashboardPage';
import { AcademiaDashboardPage } from './pages/AcademiaDashboardPage';
import { ProjectWorkspacePage } from './pages/ProjectWorkspacePage';
import { MessagesPage } from './pages/MessagesPage';
import { ReportsPage } from './pages/ReportsPage';
import { fetchConversations } from './services/api';
import type { ScreenId } from './types';

// Maps each of the 12 connected screens to its page component. Adding a new
// screen later is: add the id to ScreenId + NAV_ITEMS, write the page, and
// register it here -- nothing else in the shell needs to change.
const SCREEN_COMPONENTS: Record<ScreenId, React.ComponentType> = {
  landing: HomePage,
  'industry-dashboard': IndustryDashboardPage,
  'problem-builder': ProblemBuilderPage,
  matching: MatchingPage,
  challenges: ChallengesPage,
  meetings: MeetingsPage,
  'startup-dashboard': StartupDashboardPage,
  'mentor-dashboard': MentorDashboardPage,
  'msme-dashboard': MsmeDashboardPage,
  'academia-dashboard': AcademiaDashboardPage,
  'project-workspace': ProjectWorkspacePage,
  messages: MessagesPage,
  reports: ReportsPage,
};

function AuthenticatedApp() {
  const { activeScreen } = useWorkspace();
  const [searchQuery, setSearchQuery] = useState('');
  const [totalUnread, setTotalUnread] = useState(0);

  useEffect(() => {
    fetchConversations().then((conversations) => {
      const unread = Object.values(conversations).reduce((sum, c) => sum + c.unread, 0);
      setTotalUnread(unread);
    });
  }, [activeScreen]);

  const ActiveScreenComponent = SCREEN_COMPONENTS[activeScreen] ?? HomePage;

  return (
    <AppShell searchQuery={searchQuery} onSearchChange={setSearchQuery} totalUnread={totalUnread}>
      <ActiveScreenComponent />
    </AppShell>
  );
}

function RootRouter() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 text-slate-400 text-sm">
        Loading DEEP / IVDP…
      </div>
    );
  }

  if (!isAuthenticated) {
    return <LoginPage />;
  }

  return (
    <WorkspaceProvider>
      <AuthenticatedApp />
    </WorkspaceProvider>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <RootRouter />
    </AuthProvider>
  );
}
