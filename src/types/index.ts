// Domain model shared across the DEEP / IVDP platform.
// Keeping these as plain TypeScript interfaces means the mock API layer
// (services/api.ts) and a future real backend can share the exact same
// shapes -- swap the implementation, not the types.

export type RoleId =
  | 'industry'
  | 'startup'
  | 'mentor'
  | 'msme'
  | 'academia'
  | 'investor'
  | 'government'
  | 'admin';

export interface RoleConfig {
  id: RoleId;
  label: string;
  org: string;
  desc: string;
  iconName: RoleIconName;
  accent: string;
  badgeClass: string;
  btnClass: string;
  ringClass: string;
  textClass: string;
  softBg: string;
  barClass: string;
  defaultScreen: ScreenId;
}

export type RoleIconName =
  | 'Building2'
  | 'Rocket'
  | 'Users'
  | 'Factory'
  | 'GraduationCap'
  | 'TrendingUp'
  | 'Landmark'
  | 'ShieldCheck';

export type ScreenId =
  | 'landing'
  | 'industry-dashboard'
  | 'problem-builder'
  | 'matching'
  | 'challenges'
  | 'meetings'
  | 'startup-dashboard'
  | 'mentor-dashboard'
  | 'msme-dashboard'
  | 'academia-dashboard'
  | 'project-workspace'
  | 'messages'
  | 'reports';

// --- Auth ---

export interface SessionUser {
  id: string;
  name: string;
  email: string;
  role: RoleId;
  org: string;
  avatarInitial: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
  role: RoleId;
}

export interface AuthResult {
  user: SessionUser;
  token: string;
}

// --- Domain entities ---

export interface ProblemStatement {
  id: string;
  industry: string;
  domain: string;
  subDomain: string;
  title: string;
  outcome: string;
  trl: string;
  budget: string;
  timeline: string;
  ipTerms: string;
  status: 'Active' | 'Draft' | 'Closed';
  createdAt: string;
}

export type SolutionType = 'Startup' | 'MSME' | 'Academia';

export interface Solution {
  id: string;
  company: string;
  title: string;
  type: SolutionType;
  trl: number;
  mrl: number;
  score: number;
  location: string;
  tags: string[];
  summary: string;
  shortlisted: boolean;
}

export type ChallengeStatus = 'Open' | 'Shortlisted' | 'Closed';

export interface Challenge {
  id: string;
  title: string;
  org: string;
  budget: string;
  applications: number;
  deadline: string;
  status: ChallengeStatus;
  domain: string;
  description: string;
}

export type MeetingStatus = 'Upcoming' | 'Scheduled' | 'Completed';

export interface Meeting {
  id: string;
  title: string;
  with: string;
  date: string;
  time: string;
  status: MeetingStatus;
  type: string;
  notes: string;
}

export type MilestoneStatus = 'Complete' | 'In progress' | 'Pending';

export interface Milestone {
  id: string;
  title: string;
  owner: string;
  due: string;
  status: MilestoneStatus;
}

export interface ChatMessage {
  id: number;
  sender: string;
  time: string;
  text: string;
  mine: boolean;
}

export interface Conversation {
  id: string;
  name: string;
  role: string;
  subtitle: string;
  unread: number;
  messages: ChatMessage[];
}

// --- Analytics (time-series / aggregate shapes ready for charting) ---

export interface PipelineStage {
  stage: string;
  count: number;
  color: string;
}

export interface StatusBreakdown {
  label: string;
  pct: number;
  color: string;
}

export interface MonthlyTrendPoint {
  month: string;
  challenges: number;
  applications: number;
  pilots: number;
  investmentCr: number;
}

export interface ReadinessDimension {
  dim: string;
  score: number;
  industryAvg: number;
}

export interface KpiCard {
  label: string;
  val: string;
  tone?: string;
}

export interface SolutionTypeShare {
  type: string;
  count: number;
}

export interface RoleEngagement {
  role: string;
  activeUsers: number;
}

export interface AnalyticsSnapshot {
  kpis: KpiCard[];
  pipeline: PipelineStage[];
  applicationsByStatus: StatusBreakdown[];
  monthlyTrend: MonthlyTrendPoint[];
  solutionTypeShare: SolutionTypeShare[];
  roleEngagement: RoleEngagement[];
  avgTrlByDomain: { domain: string; trl: number }[];
}
