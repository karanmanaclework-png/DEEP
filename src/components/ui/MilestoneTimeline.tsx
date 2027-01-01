import { motion } from 'framer-motion';
import { getIcon } from '../../config/icons';
import type { Milestone } from '../../types';

interface MilestoneTimelineProps {
  milestones: Milestone[];
  onToggle: (id: string) => void;
}

/** Animated vertical timeline for the Project Workspace milestones list. */
export function MilestoneTimeline({ milestones, onToggle }: MilestoneTimelineProps) {
  const CheckCircleIcon = getIcon('CheckCircle2');
  const ClockIcon = getIcon('Clock');

  return (
    <div className="relative pl-2">
      <div className="absolute left-[19px] top-2 bottom-2 w-0.5 bg-slate-100" />
      <div className="space-y-3">
        {milestones.map((m, idx) => {
          const isComplete = m.status === 'Complete';
          const isActive = m.status === 'In progress';
          return (
            <motion.button
              key={m.id}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              onClick={() => onToggle(m.id)}
              className="relative w-full flex items-center gap-3 pl-0 text-left group"
            >
              <motion.div
                animate={isComplete ? { scale: [1, 1.15, 1] } : {}}
                transition={{ duration: 0.4 }}
                className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center border-2 shrink-0 ${
                  isComplete
                    ? 'bg-emerald-500 border-emerald-500'
                    : isActive
                    ? 'bg-blue-50 border-blue-500'
                    : 'bg-white border-slate-200'
                }`}
              >
                {isComplete ? (
                  <CheckCircleIcon className="w-5 h-5 text-white" />
                ) : isActive ? (
                  <ClockIcon className="w-4 h-4 text-blue-600" />
                ) : (
                  <span className="w-2 h-2 rounded-full bg-slate-300" />
                )}
              </motion.div>
              <div className="flex-1 flex items-center justify-between p-3.5 rounded-xl bg-slate-50 border border-slate-200 group-hover:border-blue-300 transition-colors">
                <div>
                  <div className={`text-sm font-semibold ${isComplete ? 'line-through text-slate-400' : 'text-slate-900'}`}>
                    {m.title}
                  </div>
                  <div className="text-xs text-slate-500">{m.owner} • Due {m.due}</div>
                </div>
                <span
                  className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full shrink-0 ml-2 ${
                    isComplete ? 'bg-emerald-100 text-emerald-700' : isActive ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {m.status}
                </span>
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
