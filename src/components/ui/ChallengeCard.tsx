import { motion } from 'framer-motion';
import { StatusBadge } from './StatusBadge';
import { Button } from './Button';
import type { Challenge } from '../../types';

interface ChallengeCardProps {
  challenge: Challenge;
  onOpen: (c: Challenge) => void;
  index?: number;
}

/** Reusable challenge card for the Innovation Challenges screen. */
export function ChallengeCard({ challenge: c, onOpen, index = 0 }: ChallengeCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: Math.min(index, 6) * 0.04 }}
      whileHover={{ y: -4, boxShadow: '0 12px 28px -10px rgba(15,23,42,0.18)' }}
      className="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col justify-between"
    >
      <div>
        <div className="flex justify-between items-center">
          <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-purple-50 text-purple-700">{c.domain}</span>
          <span className="text-xs font-bold text-emerald-700">{c.budget}</span>
        </div>
        <h3 className="font-bold text-slate-900 mt-3">{c.title}</h3>
        <div className="text-xs text-slate-500 mt-0.5">{c.org}</div>
        <p className="text-xs text-slate-600 mt-3">{c.description}</p>
        <div className="mt-3">
          <StatusBadge status={c.status} />
        </div>
      </div>
      <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
        <span className="text-xs text-slate-500">{c.applications} applications · {c.deadline}</span>
        <Button onClick={() => onOpen(c)} className="bg-purple-600 hover:bg-purple-700 text-xs py-1.5">
          Apply / View
        </Button>
      </div>
    </motion.div>
  );
}
