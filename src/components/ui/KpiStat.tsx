import type { KpiCard } from '../../types';

interface KpiStatGridProps {
  items: KpiCard[];
  columns?: string;
}

/** Renders a responsive grid of KPI stat tiles (used on every dashboard). */
export function KpiStatGrid({ items, columns = 'grid-cols-2 lg:grid-cols-5' }: KpiStatGridProps) {
  return (
    <div className={`grid ${columns} gap-4`}>
      {items.map((k) => (
        <div key={k.label} className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
          <div className="text-xs text-slate-500">{k.label}</div>
          <div className={`text-2xl font-bold mt-1 ${k.tone ?? 'text-slate-900'}`}>{k.val}</div>
        </div>
      ))}
    </div>
  );
}
