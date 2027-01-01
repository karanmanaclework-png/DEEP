import { motion } from 'framer-motion';
import { Button } from './Button';
import { getIcon } from '../../config/icons';
import type { Solution } from '../../types';

interface SolutionCardProps {
  solution: Solution;
  onToggleShortlist: (id: string) => void;
  onScheduleMeeting: () => void;
  index?: number;
}

const TYPE_ICON: Record<string, string> = {
  Startup: 'Rocket',
  MSME: 'Factory',
  Academia: 'GraduationCap',
};

const TYPE_ICON_BG: Record<string, string> = {
  Startup: 'bg-emerald-50 text-emerald-600',
  MSME: 'bg-orange-50 text-orange-600',
  Academia: 'bg-purple-50 text-purple-600',
};

function scoreColor(score: number) {
  if (score >= 90) return 'text-emerald-600';
  if (score >= 80) return 'text-blue-600';
  return 'text-amber-600';
}

/**
 * Reusable solution card for Matching results & dashboard "top solutions" lists.
 * Matches the wireframe layout: logo/icon avatar on the left, title + provider
 * + TRL/type tag pills in the middle, and the match score right-aligned
 * (not a pill badge) with a "View Profile" button beneath it.
 */
export function SolutionCard({ solution: s, onToggleShortlist, onScheduleMeeting, index = 0 }: SolutionCardProps) {
  const MapPinIcon = getIcon('MapPin');
  const TypeIcon = getIcon(TYPE_ICON[s.type] ?? 'Building2');
  const iconBg = TYPE_ICON_BG[s.type] ?? 'bg-slate-100 text-slate-600';

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: Math.min(index, 6) * 0.04 }}
      whileHover={{ y: -4, boxShadow: '0 12px 28px -10px rgba(15,23,42,0.18)' }}
      className="bg-white rounded-2xl border border-slate-200 p-5"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3 min-w-0">
          {/* Logo / icon avatar, matching the wireframe's solution-card logo tile */}
          <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${iconBg}`}>
            <TypeIcon className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <h3 className="font-bold text-slate-900 truncate">{s.title}</h3>
            <div className="text-xs font-medium text-blue-600 mt-0.5 truncate">{s.company}</div>
            <div className="flex flex-wrap gap-1.5 mt-2">
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 font-medium">TRL {s.trl}</span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 font-medium">{s.type}</span>
              {s.tags.slice(0, 2).map((tag) => (
                <span key={tag} className="text-[10px] px-2 py-0.5 rounded-full bg-slate-50 text-slate-500 border border-slate-200">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Match score, right-aligned and inline (not a pill), matching the wireframe */}
        <div className="text-right shrink-0">
          <div className="text-[10px] text-slate-400">Match Score</div>
          <div className={`text-lg font-bold ${scoreColor(s.score)}`}>{s.score}%</div>
        </div>
      </div>

      <p className="text-xs text-slate-500 mt-3 leading-relaxed">{s.summary}</p>
      <div className="flex items-center gap-1 text-[11px] text-slate-400 mt-2">
        <MapPinIcon className="w-3.5 h-3.5" /> {s.location}
      </div>

      <div className="mt-4 pt-4 border-t border-slate-100 flex gap-2">
        <motion.button
          whileTap={{ scale: 0.96 }}
          onClick={() => onToggleShortlist(s.id)}
          className={`flex-1 py-2 rounded-lg text-xs font-semibold border transition-colors ${
            s.shortlisted
              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
              : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
          }`}
        >
          {s.shortlisted ? '✓ Shortlisted' : 'Shortlist'}
        </motion.button>
        <Button onClick={onScheduleMeeting} className="flex-1 text-xs">
          View Profile
        </Button>
      </div>
    </motion.div>
  );
}
