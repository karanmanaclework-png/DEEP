import { motion } from 'framer-motion';

const STATUS_STYLES: Record<string, string> = {
  // Generic
  Active: 'bg-blue-100 text-blue-700',
  Open: 'bg-blue-100 text-blue-700',
  Draft: 'bg-slate-100 text-slate-600',
  Closed: 'bg-slate-200 text-slate-600',
  Private: 'bg-indigo-100 text-indigo-700',
  // Applications
  New: 'bg-blue-100 text-blue-700',
  'Under Review': 'bg-amber-100 text-amber-700',
  Shortlisted: 'bg-emerald-100 text-emerald-700',
  Applied: 'bg-blue-100 text-blue-700',
  Rejected: 'bg-rose-100 text-rose-700',
  Accepted: 'bg-emerald-100 text-emerald-700',
  Withdrawn: 'bg-slate-100 text-slate-500',
  Qualified: 'bg-emerald-100 text-emerald-700',
  // Milestones / project
  Completed: 'bg-emerald-100 text-emerald-700',
  Complete: 'bg-emerald-100 text-emerald-700',
  'In Progress': 'bg-blue-100 text-blue-700',
  'In progress': 'bg-blue-100 text-blue-700',
  Pending: 'bg-slate-100 text-slate-500',
  // Meetings
  Upcoming: 'bg-blue-100 text-blue-700',
  Scheduled: 'bg-indigo-100 text-indigo-700',
};

interface StatusBadgeProps {
  status: string;
  className?: string;
  animated?: boolean;
}

/** Reusable color-coded status pill, shared across challenges, applications, milestones, meetings. */
export function StatusBadge({ status, className = '', animated = true }: StatusBadgeProps) {
  const style = STATUS_STYLES[status] ?? 'bg-slate-100 text-slate-600';
  const Comp = animated ? motion.span : 'span';
  const motionProps = animated
    ? { initial: { opacity: 0, scale: 0.85 }, animate: { opacity: 1, scale: 1 }, transition: { duration: 0.2 } }
    : {};
  return (
    <Comp
      className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full inline-block ${style} ${className}`}
      {...motionProps}
    >
      {status}
    </Comp>
  );
}
