import type {
  AuthResult,
  LoginCredentials,
  SessionUser,
  RoleId,
  ProblemStatement,
  Solution,
  Challenge,
  Meeting,
  Milestone,
  Conversation,
  AnalyticsSnapshot,
} from '../types';
import { ROLES } from '../config/roles';
import {
  INITIAL_PROBLEMS,
  INITIAL_SOLUTIONS,
  INITIAL_CHALLENGES,
  INITIAL_MEETINGS,
  INITIAL_MILESTONES,
  INITIAL_DECISIONS,
  INITIAL_MESSAGES,
  INDUSTRY_KPIS,
  INNOVATION_PIPELINE,
  APPLICATIONS_BY_STATUS,
  MONTHLY_TREND,
  SOLUTION_TYPE_SHARE,
  ROLE_ENGAGEMENT,
  AVG_TRL_BY_DOMAIN,
} from '../data/mockData';

// ---------------------------------------------------------------------------
// MOCK API / SERVICE LAYER
//
// Every screen talks to the "backend" only through the functions exported
// here -- never by importing data/mockData.ts directly. That is the single
// seam to swap when a real backend exists:
//
//   1. Keep the exported function names & return types identical.
//   2. Replace the body of each function with a `fetch('/api/...')` call
//      (or an axios client, GraphQL query, etc.) that resolves to the same
//      shape.
//   3. Point `API_BASE_URL` below at the real API host.
//   4. Swap `mockLogin` for a real authentication call (e.g. Cognito,
//      Auth0, your own /auth/login endpoint) returning { user, token }.
//
// Nothing in components/pages needs to change because they only depend on
// these function signatures and the shared types in src/types.
// ---------------------------------------------------------------------------

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? '/api';
export const USE_MOCK_API = (import.meta.env.VITE_USE_MOCK_API ?? 'true') === 'true';

const LATENCY_MS = 260;

function delay<T>(value: T, ms: number = LATENCY_MS): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

// In-memory "database" for the mock API. Mutating functions operate on this
// module-level state so the UI sees consistent results across screens during
// a session, the same way it would against a real backend.
const db = {
  problems: [...INITIAL_PROBLEMS],
  solutions: [...INITIAL_SOLUTIONS],
  challenges: [...INITIAL_CHALLENGES],
  meetings: [...INITIAL_MEETINGS],
  milestones: [...INITIAL_MILESTONES],
  decisions: [...INITIAL_DECISIONS],
  conversations: { ...INITIAL_MESSAGES } as Record<string, Conversation>,
};

// --- Dummy user directory (one demo login per role) -----------------------
// Password is intentionally fixed ("deep@123") for every demo account so
// QA / stakeholders can explore all roles quickly. Replace with a real
// identity provider when ready; the UI never hardcodes these values again
// beyond this file.
interface DemoAccount {
  email: string;
  password: string;
  user: SessionUser;
}

const DEMO_ACCOUNTS: DemoAccount[] = (Object.keys(ROLES) as RoleId[]).map((roleId) => {
  const role = ROLES[roleId];
  return {
    email: `${roleId}@deep.demo`,
    password: 'deep@123',
    user: {
      id: `USR-${roleId}`,
      name: role.org,
      email: `${roleId}@deep.demo`,
      role: roleId,
      org: role.org,
      avatarInitial: role.label.charAt(0),
    },
  };
});

export function listDemoAccounts(): { email: string; password: string; role: RoleId; label: string }[] {
  return DEMO_ACCOUNTS.map((a) => ({
    email: a.email,
    password: a.password,
    role: a.user.role,
    label: ROLES[a.user.role].label,
  }));
}

// --- Auth -------------------------------------------------------------

export async function mockLogin(credentials: LoginCredentials): Promise<AuthResult> {
  if (!USE_MOCK_API) {
    const res = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials),
    });
    if (!res.ok) throw new Error('Invalid credentials');
    return res.json();
  }

  const account = DEMO_ACCOUNTS.find(
    (a) => a.email.toLowerCase() === credentials.email.toLowerCase() && a.user.role === credentials.role
  );

  if (!account || account.password !== credentials.password) {
    await delay(null, 350);
    throw new Error('Invalid email, password, or role combination.');
  }

  const token = `demo-token.${account.user.id}.${Date.now()}`;
  return delay({ user: account.user, token }, 450);
}

export async function mockRegister(
  name: string,
  email: string,
  role: RoleId
): Promise<AuthResult> {
  if (!USE_MOCK_API) {
    const res = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, role }),
    });
    if (!res.ok) throw new Error('Registration failed');
    return res.json();
  }

  const user: SessionUser = {
    id: `USR-${role}-${Date.now()}`,
    name: name || ROLES[role].org,
    email,
    role,
    org: name || ROLES[role].org,
    avatarInitial: (name || ROLES[role].label).charAt(0).toUpperCase(),
  };
  const token = `demo-token.${user.id}.${Date.now()}`;
  return delay({ user, token }, 450);
}

export async function mockLogout(): Promise<void> {
  if (!USE_MOCK_API) {
    await fetch(`${API_BASE_URL}/auth/logout`, { method: 'POST' });
    return;
  }
  return delay(undefined, 120);
}

// --- Problem statements --------------------------------------------------

export async function fetchProblems(): Promise<ProblemStatement[]> {
  if (!USE_MOCK_API) return fetch(`${API_BASE_URL}/problems`).then((r) => r.json());
  return delay([...db.problems]);
}

export async function createProblem(
  input: Omit<ProblemStatement, 'id' | 'status' | 'createdAt'>
): Promise<ProblemStatement> {
  if (!USE_MOCK_API) {
    return fetch(`${API_BASE_URL}/problems`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
    }).then((r) => r.json());
  }
  const created: ProblemStatement = {
    id: `PS-${100 + db.problems.length + 1}`,
    status: 'Active',
    createdAt: new Date().toISOString().slice(0, 10),
    ...input,
  };
  db.problems = [created, ...db.problems];
  return delay(created);
}

// --- Solutions matching ----------------------------------------------------

export async function fetchSolutions(): Promise<Solution[]> {
  if (!USE_MOCK_API) return fetch(`${API_BASE_URL}/solutions`).then((r) => r.json());
  return delay([...db.solutions]);
}

export async function toggleSolutionShortlist(id: string): Promise<Solution[]> {
  if (!USE_MOCK_API) {
    return fetch(`${API_BASE_URL}/solutions/${id}/shortlist`, { method: 'POST' }).then((r) => r.json());
  }
  db.solutions = db.solutions.map((s) => (s.id === id ? { ...s, shortlisted: !s.shortlisted } : s));
  return delay([...db.solutions]);
}

// --- Challenges --------------------------------------------------------

export async function fetchChallenges(): Promise<Challenge[]> {
  if (!USE_MOCK_API) return fetch(`${API_BASE_URL}/challenges`).then((r) => r.json());
  return delay([...db.challenges]);
}

export async function applyToChallenge(id: string): Promise<Challenge[]> {
  if (!USE_MOCK_API) {
    return fetch(`${API_BASE_URL}/challenges/${id}/apply`, { method: 'POST' }).then((r) => r.json());
  }
  db.challenges = db.challenges.map((c) => (c.id === id ? { ...c, applications: c.applications + 1 } : c));
  return delay([...db.challenges]);
}

// --- Meetings ------------------------------------------------------------

export async function fetchMeetings(): Promise<Meeting[]> {
  if (!USE_MOCK_API) return fetch(`${API_BASE_URL}/meetings`).then((r) => r.json());
  return delay([...db.meetings]);
}

export async function createMeeting(input: Omit<Meeting, 'id' | 'status' | 'notes'>): Promise<Meeting[]> {
  if (!USE_MOCK_API) {
    return fetch(`${API_BASE_URL}/meetings`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
    }).then((r) => r.json());
  }
  const created: Meeting = {
    id: `MTG-${db.meetings.length + 1}`,
    status: 'Upcoming',
    notes: 'Added from Meetings Center.',
    ...input,
  };
  db.meetings = [created, ...db.meetings];
  return delay([...db.meetings]);
}

// --- Project workspace (milestones + decisions) ---------------------------

export async function fetchMilestones(): Promise<Milestone[]> {
  if (!USE_MOCK_API) return fetch(`${API_BASE_URL}/milestones`).then((r) => r.json());
  return delay([...db.milestones]);
}

export async function toggleMilestoneStatus(id: string): Promise<Milestone[]> {
  if (!USE_MOCK_API) {
    return fetch(`${API_BASE_URL}/milestones/${id}/toggle`, { method: 'POST' }).then((r) => r.json());
  }
  db.milestones = db.milestones.map((m) =>
    m.id === id ? { ...m, status: m.status === 'Complete' ? 'In progress' : 'Complete' } : m
  );
  return delay([...db.milestones]);
}

export async function fetchDecisions(): Promise<string[]> {
  if (!USE_MOCK_API) return fetch(`${API_BASE_URL}/decisions`).then((r) => r.json());
  return delay([...db.decisions]);
}

export async function addDecision(text: string): Promise<string[]> {
  if (!USE_MOCK_API) {
    return fetch(`${API_BASE_URL}/decisions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text }),
    }).then((r) => r.json());
  }
  db.decisions = [text, ...db.decisions];
  return delay([...db.decisions]);
}

// --- Messages ------------------------------------------------------------

export async function fetchConversations(): Promise<Record<string, Conversation>> {
  if (!USE_MOCK_API) return fetch(`${API_BASE_URL}/conversations`).then((r) => r.json());
  return delay({ ...db.conversations });
}

export async function sendMessage(threadId: string, text: string): Promise<Record<string, Conversation>> {
  if (!USE_MOCK_API) {
    return fetch(`${API_BASE_URL}/conversations/${threadId}/messages`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text }),
    }).then((r) => r.json());
  }
  const thread = db.conversations[threadId];
  if (thread) {
    db.conversations = {
      ...db.conversations,
      [threadId]: {
        ...thread,
        unread: 0,
        messages: [
          ...thread.messages,
          { id: Date.now(), sender: 'You', time: 'Just now', text, mine: true },
        ],
      },
    };
  }
  return delay({ ...db.conversations });
}

export async function markThreadRead(threadId: string): Promise<Record<string, Conversation>> {
  if (!USE_MOCK_API) {
    return fetch(`${API_BASE_URL}/conversations/${threadId}/read`, { method: 'POST' }).then((r) => r.json());
  }
  const thread = db.conversations[threadId];
  if (thread) {
    db.conversations = { ...db.conversations, [threadId]: { ...thread, unread: 0 } };
  }
  return delay({ ...db.conversations });
}

// --- Analytics (feeds KPI strips + future charts) -------------------------

export async function fetchAnalyticsSnapshot(): Promise<AnalyticsSnapshot> {
  if (!USE_MOCK_API) return fetch(`${API_BASE_URL}/analytics/industry`).then((r) => r.json());
  return delay({
    kpis: INDUSTRY_KPIS,
    pipeline: INNOVATION_PIPELINE,
    applicationsByStatus: APPLICATIONS_BY_STATUS,
    monthlyTrend: MONTHLY_TREND,
    solutionTypeShare: SOLUTION_TYPE_SHARE,
    roleEngagement: ROLE_ENGAGEMENT,
    avgTrlByDomain: AVG_TRL_BY_DOMAIN,
  });
}
