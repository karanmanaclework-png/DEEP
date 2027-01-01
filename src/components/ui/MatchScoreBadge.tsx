import { motion } from 'framer-motion';

interface MatchScoreBadgeProps {
  score: number;
  size?: 'sm' | 'md';
}

function scoreColor(score: number) {
  if (score >= 90) return { bg: 'bg-emerald-100', text: 'text-emerald-700', ring: '#059669' };
  if (score >= 80) return { bg: 'bg-blue-100', text: 'text-blue-700', ring: '#2563eb' };
  return { bg: 'bg-amber-100', text: 'text-amber-700', ring: '#d97706' };
}

/** Animated match-score badge used on solution cards, top-matches lists, etc. */
export function MatchScoreBadge({ score, size = 'md' }: MatchScoreBadgeProps) {
  const { bg, text } = scoreColor(score);
  const sizeClass = size === 'sm' ? 'text-[10px] px-2 py-0.5' : 'text-xs px-2.5 py-1';
  return (
    <motion.span
      initial={{ opacity: 0, x: 8 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.25 }}
      className={`font-bold rounded-full inline-flex items-center gap-1 ${bg} ${text} ${sizeClass}`}
    >
      {score}% Match
    </motion.span>
  );
}
