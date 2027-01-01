import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Tabs } from '../components/ui/Tabs';
import { Modal } from '../components/ui/Modal';
import { Button } from '../components/ui/Button';
import { ChallengeCard } from '../components/ui/ChallengeCard';
import { EmptyState } from '../components/ui/EmptyState';
import { useWorkspace } from '../context/WorkspaceContext';
import { applyToChallenge, fetchChallenges } from '../services/api';
import type { Challenge } from '../types';

const TABS = ['All', 'Open', 'Private', 'Closed', 'My Challenges'];

/** SCREEN 5: Innovation Challenges — calls for applications & selection workflow. */
export function ChallengesPage() {
  const { showToast } = useWorkspace();
  const [challenges, setChallenges] = useState<Challenge[]>([]);
  const [tab, setTab] = useState('All');
  const [selected, setSelected] = useState<Challenge | null>(null);

  useEffect(() => {
    fetchChallenges().then(setChallenges);
  }, []);

  const visible = useMemo(() => {
    if (tab === 'All') return challenges;
    if (tab === 'My Challenges') return challenges.slice(0, 1); // demo: first challenge is "mine"
    if (tab === 'Private') return [];
    return challenges.filter((c) => c.status === tab);
  }, [challenges, tab]);

  const stats = useMemo(() => {
    const open = challenges.filter((c) => c.status === 'Open').length;
    const totalApps = challenges.reduce((s, c) => s + c.applications, 0);
    const closed = challenges.filter((c) => c.status === 'Closed').length;
    const shortlisted = challenges.filter((c) => c.status === 'Shortlisted').length;
    return { open, totalApps, closed, shortlisted };
  }, [challenges]);

  const handleApply = async () => {
    if (!selected) return;
    const updated = await applyToChallenge(selected.id);
    setChallenges(updated);
    setSelected(null);
    showToast('Application submitted to challenge!');
  };

  const selectionRatio = challenges.length > 0 ? Math.round((stats.shortlisted / challenges.length) * 100) : 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Innovation Challenges</h1>
          <p className="text-sm text-slate-500">Challenge calls and selection workflow</p>
        </div>
        <Button onClick={() => showToast('Challenge creation form would open here')} iconName="Plus" className="bg-purple-600 hover:bg-purple-700">
          Create Challenge
        </Button>
      </div>

      <div className="grid lg:grid-cols-4 gap-4">
        {[
          { label: 'Open Challenges', val: stats.open, tone: 'text-purple-700' },
          { label: 'Total Applications', val: stats.totalApps, tone: 'text-blue-700' },
          { label: 'Closed Challenges', val: stats.closed, tone: 'text-slate-600' },
        ].map((k, i) => (
          <motion.div
            key={k.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm"
          >
            <div className="text-xs text-slate-500">{k.label}</div>
            <div className={`text-2xl font-bold mt-1 ${k.tone}`}>{k.val}</div>
          </motion.div>
        ))}

        {/* Summary ring, matching the wireframe's "stats panel with a summary ring" */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm flex items-center gap-3"
        >
          <div className="relative w-14 h-14 shrink-0">
            <svg className="w-14 h-14 -rotate-90">
              <circle cx="28" cy="28" r="24" stroke="#f1f5f9" strokeWidth="6" fill="none" />
              <motion.circle
                cx="28"
                cy="28"
                r="24"
                stroke="#9333ea"
                strokeWidth="6"
                fill="none"
                strokeLinecap="round"
                strokeDasharray={2 * Math.PI * 24}
                initial={{ strokeDashoffset: 2 * Math.PI * 24 }}
                animate={{ strokeDashoffset: 2 * Math.PI * 24 * (1 - selectionRatio / 100) }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center text-xs font-bold text-slate-900">{selectionRatio}%</div>
          </div>
          <div className="text-xs text-slate-500">Shortlist rate across all challenges</div>
        </motion.div>
      </div>

      <Tabs tabs={TABS} active={tab} onChange={setTab} activeClass="bg-purple-600 text-white" />

      <div className="grid md:grid-cols-3 gap-5">
        {visible.length === 0 && <EmptyState title={`No ${tab.toLowerCase()} challenges`} description="Try a different tab or create a new challenge." />}
        {visible.map((c, i) => (
          <ChallengeCard key={c.id} challenge={c} onOpen={setSelected} index={i} />
        ))}
      </div>

      <div className="flex justify-center">
        <Button variant="secondary" onClick={() => setTab('All')}>View All Challenges</Button>
      </div>

      <Modal open={Boolean(selected)} onClose={() => setSelected(null)} title={selected?.title ?? ''}>
        {selected && (
          <>
            <p className="text-xs text-slate-500 mt-1">{selected.org} • Grant/Budget: {selected.budget}</p>
            <p className="text-sm text-slate-700 mt-4">{selected.description}</p>
            <div className="mt-6 flex justify-end gap-2">
              <Button variant="secondary" onClick={() => setSelected(null)}>Close</Button>
              <Button className="bg-purple-600 hover:bg-purple-700" onClick={handleApply}>Submit Application</Button>
            </div>
          </>
        )}
      </Modal>
    </div>
  );
}
