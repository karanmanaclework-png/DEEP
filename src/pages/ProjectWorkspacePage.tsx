import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Tabs } from '../components/ui/Tabs';
import { MilestoneTimeline } from '../components/ui/MilestoneTimeline';
import { getIcon } from '../config/icons';
import { addDecision, fetchDecisions, fetchMilestones, toggleMilestoneStatus } from '../services/api';
import type { Milestone } from '../types';

const TABS = ['Overview', 'Tasks', 'Milestones', 'Files', 'Discussions', 'Meetings', 'Reports'];

const TEAM = [
  { name: 'TechNova Solutions', role: 'Solution Provider', initial: 'T', color: 'bg-emerald-600' },
  { name: 'Acme Manufacturing', role: 'Industry Partner', initial: 'A', color: 'bg-blue-600' },
  { name: 'Dr. Arti Sharma', role: 'Mentor Reviewer', initial: 'D', color: 'bg-purple-600' },
  { name: 'RoboWeld AI', role: 'Reviewer', initial: 'R', color: 'bg-rose-500' },
  { name: 'IIT Mumbai', role: 'Research Partner', initial: 'I', color: 'bg-amber-500' },
];

const FILES = [
  { name: 'Requirements_Spec_v2.pdf', size: '1.8 MB' },
  { name: 'Test_Report_v2.pdf', size: '2.4 MB' },
  { name: 'Prototype_Photos.zip', size: '14 MB' },
];

// Task sub-rows under the active milestone, matching the wireframe's
// "Milestone 2: Prototype Development" task table with assignee avatars.
const ACTIVE_MILESTONE_TASKS = [
  { task: 'Design & Architecture', status: 'Completed', assignee: 'T', due: '20 May 2025' },
  { task: 'Data Collection', status: 'Completed', assignee: 'A', due: '22 May 2025' },
  { task: 'Model Training', status: 'In Progress', assignee: 'T', due: '24 May 2025' },
  { task: 'Prototype Build', status: 'In Progress', assignee: 'D', due: '24 May 2025' },
  { task: 'Internal Testing', status: 'Pending', assignee: 'R', due: '30 May 2025' },
];

/** SCREEN 11: Project Workspace — tabs, overview, milestone timeline + task rows, progress ring, team, files & discussions. */
export function ProjectWorkspacePage() {
  const [milestones, setMilestones] = useState<Milestone[]>([]);
  const [decisions, setDecisions] = useState<string[]>([]);
  const [decisionInput, setDecisionInput] = useState('');
  const [tab, setTab] = useState('Milestones');

  const PaperclipIcon = getIcon('Paperclip');
  const CheckCircleIcon = getIcon('CheckCircle2');
  const ClockIcon = getIcon('Clock');
  const FileTextIcon = getIcon('FileText');
  const MessageSquareIcon = getIcon('MessageSquare');

  useEffect(() => {
    fetchMilestones().then(setMilestones);
    fetchDecisions().then(setDecisions);
  }, []);

  const progressPct = useMemo(() => {
    if (milestones.length === 0) return 0;
    const completed = milestones.filter((m) => m.status === 'Complete').length;
    return Math.round((completed / milestones.length) * 100);
  }, [milestones]);

  const activeMilestone = milestones.find((m) => m.status === 'In progress') ?? milestones[1];

  const toggleMilestone = async (id: string) => {
    const updated = await toggleMilestoneStatus(id);
    setMilestones(updated);
  };

  const handleAddDecision = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!decisionInput.trim()) return;
    const updated = await addDecision(decisionInput.trim());
    setDecisions(updated);
    setDecisionInput('');
  };

  const circumference = 2 * Math.PI * 34;

  return (
    <div className="space-y-6">
      <Card>
        <div className="flex flex-wrap justify-between items-center gap-4">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-bold text-slate-900">AI Vision Inspection Pilot Project</h1>
              <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-700">In Progress</span>
            </div>
            <p className="text-xs text-slate-500 mt-1">TechNova Solutions • Acme Manufacturing • Mentor Reviewer</p>
            <div className="flex items-center gap-2 mt-3">
              <span className="text-[10px] text-slate-400 font-medium">Project Members</span>
              <div className="flex -space-x-2">
                {TEAM.map((t) => (
                  <div
                    key={t.name}
                    title={`${t.name} — ${t.role}`}
                    className={`w-8 h-8 rounded-full ${t.color} text-white text-xs font-bold flex items-center justify-center border-2 border-white`}
                  >
                    {t.initial}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Progress ring, matching the wireframe's "Project Progress ring (60%)" */}
          <div className="relative w-20 h-20 shrink-0">
            <svg className="w-20 h-20 -rotate-90">
              <circle cx="40" cy="40" r="34" stroke="#f1f5f9" strokeWidth="7" fill="none" />
              <motion.circle
                cx="40"
                cy="40"
                r="34"
                stroke="#2563eb"
                strokeWidth="7"
                fill="none"
                strokeLinecap="round"
                strokeDasharray={circumference}
                initial={{ strokeDashoffset: circumference }}
                animate={{ strokeDashoffset: circumference * (1 - progressPct / 100) }}
                transition={{ duration: 0.9, ease: 'easeOut' }}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center text-sm font-bold text-slate-900">{progressPct}%</div>
          </div>
        </div>
      </Card>

      <Tabs tabs={TABS} active={tab} onChange={setTab} activeClass="bg-blue-600 text-white" />

      {tab === 'Overview' && (
        <div className="grid lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-2 space-y-4">
            <h2 className="font-bold text-slate-900">Project Summary</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              This pilot validates an AI-powered vision inspection system for detecting surface defects on
              stamped sheet-metal and painted EV body panels, in partnership between Acme Manufacturing and
              TechNova Solutions, with mentor oversight from Dr. Arti Sharma.
            </p>
            <div className="grid sm:grid-cols-3 gap-3 pt-2">
              {[
                { label: 'Milestones', val: milestones.length, iconName: 'Trophy' },
                { label: 'Documents', val: FILES.length, iconName: 'FileText' },
                { label: 'Discussions', val: 5, iconName: 'MessageSquare' },
              ].map((s) => {
                const Icon = getIcon(s.iconName);
                return (
                  <div key={s.label} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-center">
                    <Icon className="w-4 h-4 text-blue-600 mx-auto mb-1" />
                    <div className="text-lg font-bold text-slate-900">{s.val}</div>
                    <div className="text-[10px] text-slate-500">{s.label}</div>
                  </div>
                );
              })}
            </div>
          </Card>

          {/* Next Meeting + Files/Discussions counts, matching the wireframe's right-rail widget */}
          <Card className="space-y-4">
            <div>
              <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">Overall Progress</h3>
              <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-blue-600"
                  initial={{ width: 0 }}
                  animate={{ width: `${progressPct}%` }}
                  transition={{ duration: 0.8 }}
                />
              </div>
            </div>
            <div className="p-3 rounded-xl bg-blue-50 border border-blue-100">
              <div className="text-[10px] text-blue-600 font-semibold uppercase">Next Meeting</div>
              <div className="text-sm font-bold text-slate-900 mt-0.5">11:00 AM Today</div>
              <Button onClick={() => setTab('Meetings')} className="w-full mt-2 text-xs py-1.5">Join Meeting</Button>
            </div>
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2 text-slate-600">
                <FileTextIcon className="w-4 h-4 text-slate-400" /> Files
              </div>
              <button onClick={() => setTab('Files')} className="text-xs font-semibold text-blue-600 hover:underline">
                {FILES.length} Documents · View All
              </button>
            </div>
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2 text-slate-600">
                <MessageSquareIcon className="w-4 h-4 text-slate-400" /> Discussions
              </div>
              <button onClick={() => setTab('Discussions')} className="text-xs font-semibold text-blue-600 hover:underline">
                5 · View All
              </button>
            </div>
          </Card>
        </div>
      )}

      {tab === 'Milestones' && (
        <div className="grid lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-2">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold text-slate-900">Milestones</h2>
              <Button variant="secondary" iconName="Plus" className="text-xs py-1.5">Add Milestone</Button>
            </div>
            <MilestoneTimeline milestones={milestones} onToggle={toggleMilestone} />

            {/* Task sub-rows under the active milestone, matching the wireframe's task table */}
            {activeMilestone && (
              <div className="mt-6 pt-5 border-t border-slate-100">
                <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-3">
                  {activeMilestone.title}: Tasks
                </h3>
                <div className="space-y-1.5">
                  <div className="grid grid-cols-[1fr_auto_auto_auto] gap-3 px-3 py-1.5 text-[10px] font-semibold text-slate-400 uppercase tracking-wide">
                    <span>Task</span>
                    <span>Status</span>
                    <span>Assignee</span>
                    <span>Due Date</span>
                  </div>
                  {ACTIVE_MILESTONE_TASKS.map((t, i) => {
                    const done = t.status === 'Completed';
                    const inProgress = t.status === 'In Progress';
                    return (
                      <motion.div
                        key={t.task}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.04 }}
                        className="grid grid-cols-[1fr_auto_auto_auto] items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-50"
                      >
                        <span className="text-sm font-medium text-slate-700 truncate">{t.task}</span>
                        <span className={`inline-flex items-center gap-1 text-[11px] font-semibold ${done ? 'text-emerald-600' : inProgress ? 'text-blue-600' : 'text-slate-400'}`}>
                          {done ? <CheckCircleIcon className="w-3.5 h-3.5" /> : <ClockIcon className="w-3.5 h-3.5" />}
                          {t.status}
                        </span>
                        <span className="w-6 h-6 rounded-full bg-slate-200 text-slate-600 text-[10px] font-bold flex items-center justify-center">
                          {t.assignee}
                        </span>
                        <span className="text-xs text-slate-400 whitespace-nowrap">{t.due}</span>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            )}
          </Card>

          <Card className="space-y-4">
            <h2 className="font-bold text-slate-900">Decisions &amp; Risks Log</h2>
            <form onSubmit={handleAddDecision} className="flex gap-2">
              <input
                value={decisionInput}
                onChange={(e) => setDecisionInput(e.target.value)}
                placeholder="Add note or risk..."
                className="flex-1 px-3 py-2 text-xs border border-slate-200 rounded-lg"
              />
              <button type="submit" className="px-3 py-2 rounded-lg bg-blue-600 text-white text-xs font-semibold">Add</button>
            </form>
            <ul className="space-y-2 text-xs text-slate-600">
              {decisions.map((d, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: 8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.03 }}
                  className="p-2.5 rounded-lg bg-slate-50 border border-slate-200"
                >
                  {d}
                </motion.li>
              ))}
            </ul>
          </Card>
        </div>
      )}

      {tab === 'Files' && (
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-slate-900">Project Files</h2>
            <Button variant="secondary" iconName="Plus" className="text-xs py-1.5">Upload File</Button>
          </div>
          <div className="space-y-2">
            {FILES.map((f, i) => (
              <motion.div
                key={f.name}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200"
              >
                <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
                  <PaperclipIcon className="w-4 h-4 text-slate-400" /> {f.name}
                </div>
                <span className="text-xs text-slate-400">{f.size}</span>
              </motion.div>
            ))}
          </div>
        </Card>
      )}

      {tab === 'Discussions' && (
        <Card>
          <h2 className="font-bold text-slate-900 mb-4">Discussions</h2>
          <div className="space-y-3 text-sm text-slate-600">
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <span className="font-semibold text-slate-900">Dr. Arti Sharma:</span> Edge inference is consistently under 18ms in the shadow run.
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <span className="font-semibold text-slate-900">TechNova Solutions:</span> Uploaded updated precision/recall metrics.
            </div>
          </div>
        </Card>
      )}

      {tab === 'Meetings' && (
        <Card className="flex items-center justify-between">
          <div>
            <h2 className="font-bold text-slate-900">Pilot Kickoff Sync</h2>
            <p className="text-xs text-slate-500">18 May · 04:00 PM · Acme / MechSense AI</p>
          </div>
          <Button iconName="Video">Join Meeting</Button>
        </Card>
      )}

      {(tab === 'Tasks' || tab === 'Reports') && (
        <Card>
          <div className="text-sm text-slate-400 text-center py-10">
            {tab} view — reuses the same project data shown in Milestones.
          </div>
        </Card>
      )}
    </div>
  );
}
