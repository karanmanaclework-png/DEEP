import { motion } from 'framer-motion';
import { getIcon } from '../../config/icons';
import { StatusBadge } from './StatusBadge';
import type { Meeting } from '../../types';

interface MeetingRowProps {
  meeting: Meeting;
  onJoin: (m: Meeting) => void;
  index?: number;
}

/** Reusable meeting card row used on the Meetings screen and dashboards' "upcoming meeting" widgets. */
export function MeetingRow({ meeting: m, onJoin, index = 0 }: MeetingRowProps) {
  const VideoIcon = getIcon('Video');

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: Math.min(index, 6) * 0.04 }}
      whileHover={{ y: -3, boxShadow: '0 10px 24px -10px rgba(15,23,42,0.16)' }}
      className="bg-white rounded-2xl border border-slate-200 p-5"
    >
      <div className="flex justify-between items-center text-xs">
        <span className="font-semibold text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-full">{m.type}</span>
        <span className="text-slate-400">{m.date} • {m.time}</span>
      </div>
      <h3 className="font-bold text-slate-900 mt-3">{m.title}</h3>
      <div className="text-sm font-medium text-slate-600">{m.with}</div>
      <p className="text-xs text-slate-500 mt-2">{m.notes}</p>
      <div className="flex items-center justify-between mt-3">
        <StatusBadge status={m.status} animated={false} />
      </div>
      <motion.button
        whileTap={{ scale: 0.97 }}
        whileHover={{ backgroundColor: '#1e293b' }}
        onClick={() => onJoin(m)}
        className="mt-4 w-full py-2 rounded-lg bg-slate-900 text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5"
      >
        <VideoIcon className="w-3.5 h-3.5" /> Join Virtual Room
      </motion.button>
    </motion.div>
  );
}
