import { motion } from 'framer-motion';
import { getIcon } from '../../config/icons';

export interface KpiCardData {
  label: string;
  val: string;
  tone?: string;
  iconName?: string;
  trend?: { value: string; positive: boolean };
}

interface KpiCardGridProps {
  items: KpiCardData[];
  columns?: string;
  accentBg?: string;
}

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } },
};

/** Animated, staggered KPI tile grid with optional icon + trend indicator. Replaces the static KpiStatGrid. */
export function KpiCardGrid({ items, columns = 'grid-cols-2 lg:grid-cols-5', accentBg = 'bg-slate-50' }: KpiCardGridProps) {
  const TrendUpIcon = getIcon('TrendingUp');

  return (
    <motion.div
      className={`grid ${columns} gap-4`}
      variants={containerVariants}
      initial="hidden"
      animate="show"
    >
      {items.map((k) => {
        const Icon = k.iconName ? getIcon(k.iconName) : null;
        return (
          <motion.div
            key={k.label}
            variants={itemVariants}
            whileHover={{ y: -3, boxShadow: '0 8px 20px -6px rgba(15,23,42,0.12)' }}
            transition={{ duration: 0.2 }}
            className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm cursor-default"
          >
            <div className="flex items-center justify-between">
              <div className="text-xs text-slate-500">{k.label}</div>
              {Icon && (
                <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${accentBg}`}>
                  <Icon className={`w-3.5 h-3.5 ${k.tone ?? 'text-slate-500'}`} />
                </div>
              )}
            </div>
            <div className="flex items-end justify-between mt-1.5">
              <div className={`text-2xl font-bold ${k.tone ?? 'text-slate-900'}`}>{k.val}</div>
              {k.trend && (
                <span className={`text-[11px] font-semibold flex items-center gap-0.5 ${k.trend.positive ? 'text-emerald-600' : 'text-rose-600'}`}>
                  <TrendUpIcon className={`w-3 h-3 ${k.trend.positive ? '' : 'rotate-180'}`} />
                  {k.trend.value}
                </span>
              )}
            </div>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
