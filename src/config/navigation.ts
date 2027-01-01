import type { ScreenId } from '../types';

export interface NavItem {
  id: ScreenId;
  label: string;
  iconName:
    | 'Layers'
    | 'Building2'
    | 'FilePlus2'
    | 'Sparkles'
    | 'Trophy'
    | 'Calendar'
    | 'Rocket'
    | 'Users'
    | 'Factory'
    | 'GraduationCap'
    | 'FolderKanban'
    | 'MessageSquare'
    | 'BarChart3';
}

// The 12 connected screens from the wireframe screen map (slide 5/6).
export const NAV_ITEMS: NavItem[] = [
  { id: 'landing', label: 'Role Entry / Landing', iconName: 'Layers' },
  { id: 'industry-dashboard', label: 'Industry Dashboard', iconName: 'Building2' },
  { id: 'problem-builder', label: 'Problem Builder', iconName: 'FilePlus2' },
  { id: 'matching', label: 'Solutions Matching', iconName: 'Sparkles' },
  { id: 'challenges', label: 'Innovation Challenges', iconName: 'Trophy' },
  { id: 'meetings', label: 'Meetings & Collab', iconName: 'Calendar' },
  { id: 'startup-dashboard', label: 'Startup Dashboard', iconName: 'Rocket' },
  { id: 'mentor-dashboard', label: 'Mentor Dashboard', iconName: 'Users' },
  { id: 'msme-dashboard', label: 'MSME Dashboard', iconName: 'Factory' },
  { id: 'academia-dashboard', label: 'Academia / Research', iconName: 'GraduationCap' },
  { id: 'project-workspace', label: 'Project Workspace', iconName: 'FolderKanban' },
  { id: 'messages', label: 'Messages Center', iconName: 'MessageSquare' },
  { id: 'reports', label: 'Reports & Analytics', iconName: 'BarChart3' },
];

// Which screens each role can see in its sidebar (navigation crosswall, slide 6).
export const ROLE_SCREEN_MAP: Record<string, ScreenId[]> = {
  industry: ['landing', 'industry-dashboard', 'problem-builder', 'matching', 'challenges', 'meetings', 'project-workspace', 'messages'],
  startup: ['landing', 'startup-dashboard', 'matching', 'challenges', 'meetings', 'project-workspace', 'messages'],
  msme: ['landing', 'msme-dashboard', 'matching', 'challenges', 'meetings', 'project-workspace', 'messages'],
  academia: ['landing', 'academia-dashboard', 'matching', 'meetings', 'project-workspace', 'messages'],
  mentor: ['landing', 'mentor-dashboard', 'startup-dashboard', 'meetings', 'project-workspace', 'messages'],
  investor: ['landing', 'industry-dashboard', 'matching', 'challenges', 'meetings', 'project-workspace', 'messages', 'reports'],
  government: ['landing', 'matching', 'challenges', 'academia-dashboard', 'project-workspace', 'messages', 'reports'],
  admin: ['landing', 'industry-dashboard', 'challenges', 'meetings', 'project-workspace', 'messages', 'reports'],
};

// Industry also gets Reports since it owns the ecosystem-wide KPIs shown there.
ROLE_SCREEN_MAP.industry.push('reports');
