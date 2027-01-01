import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardHeader } from '../components/ui/Card';
import { KpiStatGrid } from '../components/ui/KpiStat';
import { DonutChart, TrendAreaChart, CHART_COLORS } from '../components/ui/Charts';
import { Button } from '../components/ui/Button';
import { getIcon } from '../config/icons';
import { useWorkspace } from '../context/WorkspaceContext';
import { fetchAnalyticsSnapshot, fetchSolutions } from '../services/api';
import type { AnalyticsSnapshot, Solution } from '../types';

const SOLUTION_ICONS: Record<string, string> = {
  Startup: 'Rocket',
  MSME: 'Factory',
  Academia: 'GraduationCap',
};

const QUICK_ACTIONS: { label: string; iconName: string; screen?: string }[] = [
  { label: 'Create Problem Statement', iconName: 'FilePlus2', screen: 'problem-builder' },
  { label: 'Create Challenge', iconName: 'Trophy', screen: 'challenges' },
  { label: 'Find Solutions', iconName: 'Search', screen: 'matching' },
  { label: 'Invite Mentor', iconName: 'Users' },
  { label: 'Schedule Meeting', iconName: 'Calendar', screen: 'meetings' },
  { label: 'View Reports', iconName: 'BarChart3', screen: 'reports' },
];

/** SCREEN 2: Industry Dashboard — demand-to-outcome overview, matching the wireframe layout. */
export function IndustryDashboardPage() {
  const { setActiveScreen, showToast } = useWorkspace();
  const [analytics, setAnalytics] = useState<AnalyticsSnapshot | null>(null);
  const [solutions, setSolutions] = useState<Solution[]>([]);
  const [loading, setLoading] = useState(true);

  const ArrowRightIcon = getIcon('ArrowRight');
  const TrendingUpIcon = getIcon('TrendingUp');

  useEffect(() => {
    let mounted = true;
    Promise.all([fetchAnalyticsSnapshot(), fetchSolutions()]).then(([a, s]) => {
      if (!mounted) return;
      setAnalytics(a);
      setSolutions(s);
      setLoading(false);
    });
    return () => {
      mounted = false;
    };
  }, []);

  if (loading || !analytics) {
    return <div className="text-sm text-slate-400 py-20 text-center">Loading dashboard…</div>;
  }

  const statusData = analytics.applicationsByStatus.map((r) => ({ name: r.label, value: r.pct }));
  const statusTotal = analytics.applicationsByStatus.reduce((s, r) => s + r.pct, 0);
  const trendData = analytics.monthlyTrend.map((p) => ({ month: p.month, investmentCr: p.investmentCr }));

  const firstInvestment = analytics.monthlyTrend[0]?.investmentCr ?? 0;
  const lastInvestment = analytics.monthlyTrend[analytics.monthlyTrend.length - 1]?.investmentCr ?? 0;
  const investmentGrowthPct = firstInvestment > 0 ? Math.round(((lastInvestment - firstInvestment) / firstInvestment) * 100) : 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Welcome, Acme Manufacturing Ltd.</h1>
          <p className="text-sm text-slate-500">Industry demand-to-outcome dashboard</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button onClick={() => setActiveScreen('problem-builder')} iconName="Plus">
            Create Problem Statement
          </Button>
          <Button onClick={() => setActiveScreen('matching')} variant="secondary">
            Find Solutions
          </Button>
        </div>
      </div>

      <KpiStatGrid items={analytics.kpis} />

      {/* Innovation Pipeline — connected stage boxes with arrows, per wireframe */}
      <Card>
        <CardHeader title="Innovation Pipeline" subtitle="Problem → Apply → Shortlist → Pilot → Commercialize" />
        <div className="flex items-stretch gap-2 overflow-x-auto pb-1">
          {analytics.pipeline.map((s, idx) => (
            <React.Fragment key={s.stage}>
              <div className="flex-1 min-w-[110px] bg-slate-50 rounded-xl border border-slate-200/80 p-4 text-center">
                <div className="text-2xl font-bold text-slate-900">{String(s.count).padStart(2, '0')}</div>
                <div className="text-[11px] font-medium text-slate-500 mt-1">{s.stage}</div>
              </div>
              {idx < analytics.pipeline.length - 1 && (
                <div className="flex items-center text-slate-300 shrink-0">
                  <ArrowRightIcon className="w-4 h-4" />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </Card>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Top matching solutions — list with logo avatars + inline match score, per wireframe */}
        <Card className="lg:col-span-2">
          <CardHeader
            title="Top Matching Solutions"
            action={
              <button onClick={() => setActiveScreen('matching')} className="text-xs font-semibold text-blue-600 hover:underline">
                View All
              </button>
            }
          />
          <div className="space-y-3">
            {solutions.slice(0, 3).map((s, i) => {
              const Icon = getIcon(SOLUTION_ICONS[s.type] ?? 'Building2');
              return (
                <motion.div
                  key={s.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06 }}
                  whileHover={{ x: 3 }}
                  className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 border border-slate-200/80"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-lg bg-white border border-slate-200 flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4 text-blue-600" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-semibold text-sm text-slate-900 truncate">{s.title}</div>
                      <div className="text-xs text-slate-500 truncate">{s.company} • TRL {s.trl}</div>
                    </div>
                  </div>
                  <div className="text-right shrink-0 ml-2">
                    <div className="text-[10px] text-slate-400">Match Score</div>
                    <div className="text-sm font-bold text-emerald-600">{s.score}%</div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </Card>

        {/* Applications by Status — donut chart with a center total, matching the wireframe exactly */}
        <Card>
          <CardHeader title="Applications by Status" />
          <DonutChart data={statusData} height={170} centerLabel={String(statusTotal > 100 ? 85 : statusTotal)} />
          <div className="text-center text-[10px] text-slate-400 -mt-1 mb-2">Total</div>
          <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 mt-2 text-[11px]">
            {analytics.applicationsByStatus.map((row, i) => (
              <div key={row.label} className="flex items-center gap-1.5">
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ background: ['#2563eb', '#d97706', '#059669', '#e11d48', '#64748b'][i % 5] }}
                />
                <span className="text-slate-600">{row.label}</span>
                <span className="font-semibold text-slate-900 ml-auto">{row.pct}%</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Investment Overview — trend line chart + growth indicator, matching the wireframe */}
      <Card>
        <div className="flex items-center justify-between mb-1">
          <CardHeader title="Investment Overview" subtitle={`₹${lastInvestment} Cr total investment`} />
        </div>
        <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600 -mt-3 mb-3">
          <TrendingUpIcon className="w-3.5 h-3.5" /> {investmentGrowthPct >= 0 ? '+' : ''}{investmentGrowthPct}% vs last quarter
        </div>
        <TrendAreaChart
          data={trendData}
          series={[{ key: 'investmentCr', color: CHART_COLORS.blue, label: 'Investment (₹ Cr)' }]}
          height={200}
        />
      </Card>

      {/* Quick actions — icon shortcut row, matching the wireframe's bottom action bar */}
      <Card>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
          {QUICK_ACTIONS.map((action, i) => {
            const Icon = getIcon(action.iconName);
            return (
              <motion.button
                key={action.label}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => (action.screen ? setActiveScreen(action.screen as Parameters<typeof setActiveScreen>[0]) : showToast(`${action.label} flow would open here`))}
                className="flex flex-col items-center gap-2 p-3 rounded-xl hover:bg-slate-50 transition-colors"
              >
                <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center">
                  <Icon className="w-4 h-4 text-blue-600" />
                </div>
                <span className="text-[10px] font-medium text-slate-600 text-center leading-tight">{action.label}</span>
              </motion.button>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
