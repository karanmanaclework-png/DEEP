import type {
  ProblemStatement,
  Solution,
  Challenge,
  Meeting,
  Milestone,
  Conversation,
  PipelineStage,
  StatusBreakdown,
  MonthlyTrendPoint,
  ReadinessDimension,
  KpiCard,
} from '../types';

// ---------------------------------------------------------------------------
// Seed / dummy data for the DEEP (IVDP) prototype.
// This file is the single source of truth for mock records. Every screen
// reads through services/api.ts rather than importing this file directly,
// so swapping the mock API for real HTTP calls later touches one file only.
// ---------------------------------------------------------------------------

export const INITIAL_PROBLEMS: ProblemStatement[] = [
  {
    id: 'PS-101',
    industry: 'Automotive',
    domain: 'Smart Manufacturing',
    subDomain: 'Quality Assurance',
    title: 'AI vision inspection to detect surface defects and assembly issues',
    outcome: 'Reduce defect rate by 50%; improve quality assurance throughput.',
    trl: 'TRL 5–8',
    budget: '₹50 Lakhs',
    timeline: '6 Months',
    ipTerms: 'Joint IP / Mutual NDA Required',
    status: 'Active',
    createdAt: '2027-04-02',
  },
  {
    id: 'PS-102',
    industry: 'Energy & Power',
    domain: 'EV & Battery',
    subDomain: 'Thermal Management',
    title: 'Lightweight composite enclosure with passive thermal dissipation',
    outcome: 'Cut pack weight 22% while keeping cell temperature under 45°C.',
    trl: 'TRL 5–8',
    budget: '₹75 Lakhs',
    timeline: '9 Months',
    ipTerms: 'Licensed IP, Industry retains manufacturing rights',
    status: 'Active',
    createdAt: '2027-03-18',
  },
];

export const INITIAL_SOLUTIONS: Solution[] = [
  {
    id: 'SOL-1',
    company: 'TechNova Solutions Pvt. Ltd.',
    title: 'AI Vision Inspection System',
    type: 'Startup',
    trl: 6,
    mrl: 5,
    score: 94,
    location: 'Bengaluru',
    tags: ['Computer Vision', 'Edge AI', 'Zero-Defect'],
    summary: 'Sub-millimeter surface defect detection at 120 frames/sec on automotive assembly lines.',
    shortlisted: true,
  },
  {
    id: 'SOL-2',
    company: 'RoboWeld AI Pvt. Ltd.',
    title: 'Smart Robotic Welding Cell',
    type: 'Startup',
    trl: 6,
    mrl: 6,
    score: 91,
    location: 'Pune',
    tags: ['Robotics', 'Seam Tracking', 'QA'],
    summary: 'Adaptive laser-guided robotic welding with live weld-integrity anomaly alerts.',
    shortlisted: false,
  },
  {
    id: 'SOL-3',
    company: 'MechSense AI Pvt. Ltd.',
    title: 'Predictive Maintenance Platform',
    type: 'MSME',
    trl: 7,
    mrl: 7,
    score: 89,
    location: 'Chennai',
    tags: ['IoT Sensors', 'Vibration', 'ML'],
    summary: 'Wireless acoustic & vibration analytics reducing unplanned CNC downtime by 38%.',
    shortlisted: false,
  },
  {
    id: 'SOL-4',
    company: 'IIT Mumbai Visual Lab',
    title: 'Spectral Defect Detection Algorithm',
    type: 'Academia',
    trl: 5,
    mrl: 4,
    score: 86,
    location: 'Mumbai',
    tags: ['Patent Filed', 'Deep Learning', 'Optics'],
    summary: 'Hyperspectral imaging model capable of identifying micro-cracks under painted surfaces.',
    shortlisted: false,
  },
];

export const INITIAL_CHALLENGES: Challenge[] = [
  {
    id: 'CH-1',
    title: 'AI Vision Inspection',
    org: 'Acme Manufacturing',
    budget: '₹50 Lakhs',
    applications: 32,
    deadline: '30 May 2027',
    status: 'Open',
    domain: 'Quality Assurance',
    description: 'Seeking automated camera-based defect detection for stamped sheet metal and painted EV body panels.',
  },
  {
    id: 'CH-2',
    title: 'Lightweight Composite for EV Battery Enclosure',
    org: 'AutoDrive Industries',
    budget: '₹75 Lakhs',
    applications: 18,
    deadline: '15 Jun 2027',
    status: 'Open',
    domain: 'Materials & EV',
    description: 'Develop flame-retardant, thermally conductive composite housing reducing pack weight by 22%.',
  },
  {
    id: 'CH-3',
    title: 'Energy Efficient Motor Design',
    org: 'GreenMech Pvt. Ltd.',
    budget: '₹40 Lakhs',
    applications: 21,
    deadline: 'Demo Day pending',
    status: 'Shortlisted',
    domain: 'Powertrain',
    description: 'High-efficiency rare-earth-free synchronous motor targeting 95%+ peak efficiency for commercial EVs.',
  },
];

export const INITIAL_MEETINGS: Meeting[] = [
  {
    id: 'MTG-1',
    title: 'Solution Discussion',
    with: 'TechNova Solutions',
    date: '24 May',
    time: '11:00 AM',
    status: 'Upcoming',
    type: 'Video Call',
    notes: 'Review camera mounting constraints and lighting specs for Line B.',
  },
  {
    id: 'MTG-2',
    title: 'Mentorship Session',
    with: 'Dr. Rajesh Mehta',
    date: '24 May',
    time: '02:00 PM',
    status: 'Scheduled',
    type: '1:1 Advisory',
    notes: 'Assess TRL-6 to TRL-7 pilot readiness rubric and IP filing strategy.',
  },
  {
    id: 'MTG-3',
    title: 'Research Collaboration',
    with: 'IIT Mumbai + Innovatech Corp.',
    date: '26 May',
    time: '11:00 AM',
    status: 'Upcoming',
    type: 'Virtual Room',
    notes: 'Finalize technology transfer scope and NDA redlines.',
  },
  {
    id: 'MTG-4',
    title: 'Pilot Kickoff Sync',
    with: 'Acme / MechSense AI',
    date: '18 May',
    time: '04:00 PM',
    status: 'Completed',
    type: 'Project Review',
    notes: 'Completed baseline sensor installation checklist.',
  },
];

export const INITIAL_MILESTONES: Milestone[] = [
  { id: 'M1', title: 'Requirements finalization', owner: 'Acme Manufacturing', due: '05 May', status: 'Complete' },
  { id: 'M2', title: 'AI model training', owner: 'TechNova Solutions', due: '22 May', status: 'In progress' },
  { id: 'M3', title: 'Prototype build', owner: 'TechNova Solutions', due: '08 Jun', status: 'In progress' },
  { id: 'M4', title: 'Industrial testing', owner: 'Acme + Mentor Reviewer', due: '24 Jun', status: 'Pending' },
  { id: 'M5', title: 'Pilot sign-off & ROI report', owner: 'Joint Committee', due: '10 Jul', status: 'Pending' },
];

export const INITIAL_DECISIONS: string[] = [
  'Confirmed optical enclosure spec for high-glare stamping bay.',
  'Approved 4-week shadow deployment before live line integration.',
];

export const INITIAL_MESSAGES: Record<string, Conversation> = {
  arti: {
    id: 'arti',
    name: 'Dr. Arti Sharma',
    role: 'Mentor Reviewer',
    subtitle: 'Test report review',
    unread: 2,
    messages: [
      { id: 1, sender: 'Dr. Arti Sharma', time: '10:15 AM', text: 'I reviewed the latest latency benchmark. Edge inference is consistently under 18ms.', mine: false },
      { id: 2, sender: 'You', time: '10:22 AM', text: 'Great! Please confirm the test results so we can schedule the next review meeting.', mine: true },
    ],
  },
  technova: {
    id: 'technova',
    name: 'TechNova Solutions',
    role: 'Startup Partner',
    subtitle: 'Prototype update',
    unread: 1,
    messages: [
      { id: 1, sender: 'TechNova Solutions', time: 'Yesterday', text: 'Uploaded Test_Report_v2.pdf with updated precision/recall metrics from the shadow run.', mine: false },
    ],
  },
  roboweld: {
    id: 'roboweld',
    name: 'RoboWeld Dynamics',
    role: 'Shortlisted Solution',
    subtitle: 'Project discussion',
    unread: 0,
    messages: [
      { id: 1, sender: 'RoboWeld Dynamics', time: '20 May', text: 'Happy to share our safety compliance datasheet ahead of the Demo Day.', mine: false },
    ],
  },
};

// --- Analytics seed data (used by the dashboards + future reports screen) ---

export const INDUSTRY_KPIS: KpiCard[] = [
  { label: 'Active Challenges', val: '12', tone: 'text-blue-600' },
  { label: 'Applications Received', val: '85', tone: 'text-slate-900' },
  { label: 'Shortlisted Solutions', val: '18', tone: 'text-indigo-600' },
  { label: 'Pilot Projects', val: '06', tone: 'text-emerald-600' },
  { label: 'Total Investment', val: '₹24.8 Cr', tone: 'text-amber-600' },
];

export const INNOVATION_PIPELINE: PipelineStage[] = [
  { stage: 'Problem Statements', count: 12, color: 'bg-blue-600' },
  { stage: 'Applications', count: 85, color: 'bg-indigo-600' },
  { stage: 'Shortlisted', count: 18, color: 'bg-purple-600' },
  { stage: 'Pilot', count: 6, color: 'bg-emerald-600' },
  { stage: 'Commercialized', count: 4, color: 'bg-amber-500' },
];

export const APPLICATIONS_BY_STATUS: StatusBreakdown[] = [
  { label: 'New', pct: 25, color: 'bg-blue-500' },
  { label: 'Under Review', pct: 20, color: 'bg-amber-500' },
  { label: 'Shortlisted', pct: 25, color: 'bg-emerald-500' },
  { label: 'Rejected', pct: 15, color: 'bg-rose-500' },
  { label: 'Withdrawn', pct: 15, color: 'bg-slate-400' },
];

// 6-month trend so a future analytics/reports screen can plot real charts
// (line/area charts for challenges+applications+pilots+investment over time).
export const MONTHLY_TREND: MonthlyTrendPoint[] = [
  { month: 'Dec', challenges: 7, applications: 48, pilots: 2, investmentCr: 9.4 },
  { month: 'Jan', challenges: 8, applications: 55, pilots: 3, investmentCr: 12.1 },
  { month: 'Feb', challenges: 9, applications: 63, pilots: 3, investmentCr: 15.6 },
  { month: 'Mar', challenges: 10, applications: 71, pilots: 4, investmentCr: 19.2 },
  { month: 'Apr', challenges: 11, applications: 79, pilots: 5, investmentCr: 22.5 },
  { month: 'May', challenges: 12, applications: 85, pilots: 6, investmentCr: 24.8 },
];

// Breakdown of the solution pool by provider type — feeds a pie/donut chart.
export const SOLUTION_TYPE_SHARE = [
  { type: 'Startup', count: 76 },
  { type: 'MSME', count: 34 },
  { type: 'Academia', count: 19 },
];

// Active users per role this month — feeds a column/bar comparison chart.
export const ROLE_ENGAGEMENT = [
  { role: 'Industry', activeUsers: 42 },
  { role: 'Startup', activeUsers: 168 },
  { role: 'MSME', activeUsers: 95 },
  { role: 'Academia', activeUsers: 53 },
  { role: 'Mentor', activeUsers: 31 },
  { role: 'Investor', activeUsers: 18 },
];

// Average TRL (technology readiness level) of matched solutions per domain.
export const AVG_TRL_BY_DOMAIN = [
  { domain: 'Quality Assurance', trl: 6.1 },
  { domain: 'Materials & EV', trl: 5.4 },
  { domain: 'Powertrain', trl: 6.8 },
  { domain: 'Predictive Maint.', trl: 7.0 },
  { domain: 'Research / IP', trl: 4.8 },
];

export const STARTUP_READINESS: ReadinessDimension[] = [
  { dim: 'Technology', score: 94, industryAvg: 76 },
  { dim: 'Market', score: 88, industryAvg: 70 },
  { dim: 'Team', score: 92, industryAvg: 74 },
  { dim: 'Manufacturing', score: 78, industryAvg: 68 },
  { dim: 'Finance', score: 84, industryAvg: 65 },
  { dim: 'IP Protection', score: 90, industryAvg: 72 },
];

export const STARTUP_KPIS: KpiCard[] = [
  { label: 'Applications', val: '08' },
  { label: 'Meetings', val: '03' },
  { label: 'Shortlisted', val: '02' },
  { label: 'Profile Strength', val: '92%' },
  { label: 'Funding Secured', val: '₹1.2 Cr' },
];

export const STARTUP_APPLICATIONS = [
  { name: 'AI Vision Inspection', org: 'Acme Manufacturing Ltd.', status: 'Under Review' },
  { name: 'Predictive Maintenance', org: 'Heavy Mech Corp.', status: 'Shortlisted' },
  { name: 'Smart Manufacturing Challenge', org: 'AutoDrive Industries', status: 'Applied' },
];

export const MENTOR_KPIS: KpiCard[] = [
  { label: 'Active Mentees', val: '05' },
  { label: 'Sessions this month', val: '12' },
  { label: 'Reviews', val: '03' },
  { label: 'Rating', val: '4.8 / 5' },
];

export const MENTOR_MENTEES = ['TechNova Solutions', 'RoboBuild Dynamics', 'PrediSys Systems'];

export const MENTOR_SCHEDULE = [
  '11:00 AM — TechNova Solutions',
  '02:00 PM — RoboBuild Dynamics',
  '04:00 PM — PrediSys Systems',
];

export const MSME_KPIS: KpiCard[] = [
  { label: 'Opportunities', val: '15' },
  { label: 'Enquiries', val: '07' },
  { label: 'Order Pipeline', val: '₹45 L' },
  { label: 'Profile Strength', val: '98%' },
];

export const MSME_OPPORTUNITIES = [
  { name: 'CNC Machining for EV Parts', status: 'New' },
  { name: 'Sheet Metal Components', status: 'Shortlisted' },
  { name: 'Injection Components', status: 'Qualified' },
];

export const MSME_CAPABILITIES = ['CNC Machining', 'Sheet Metal', 'Injection Moulding', 'Tool & Die Making', 'Quality Testing', 'Surface Treatment'];

export const ACADEMIA_KPIS: KpiCard[] = [
  { label: 'Research Projects', val: '12' },
  { label: 'Industry Requests', val: '08' },
  { label: 'Collaborations', val: '05' },
  { label: 'Funding', val: '₹30 L' },
];

export const ACADEMIA_RESEARCH = ['AI Defect Detection Algorithm', 'Advanced Composite Materials', 'IoT Based Predictive Analytics'];
