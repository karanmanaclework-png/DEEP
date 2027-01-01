import { useEffect, useState } from 'react';
import {
  ResponsiveContainer,
  ComposedChart,
  Area,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ReferenceLine,
} from 'recharts';
import { Card, CardHeader } from '../components/ui/Card';
import { KpiStatGrid } from '../components/ui/KpiStat';
import { fetchAnalyticsSnapshot } from '../services/api';
import type { AnalyticsSnapshot } from '../types';

// App palette (mirrors Tailwind classes used across dashboards) so every
// chart reads as part of the same product, not a bolted-on library demo.
const COLORS = {
  blue: '#2563eb',
  indigo: '#4f46e5',
  purple: '#9333ea',
  emerald: '#059669',
  amber: '#d97706',
  rose: '#e11d48',
  slate: '#475569',
  grid: '#e2e8f0',
};

const axisTick = { fontSize: 11, fill: '#64748b' };

/** SCREEN 13: Reports & Analytics — charts built from the same analytics snapshot feeding the Industry Dashboard. */
export function ReportsPage() {
  const [analytics, setAnalytics] = useState<AnalyticsSnapshot | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    fetchAnalyticsSnapshot().then((data) => {
      if (!mounted) return;
      setAnalytics(data);
      setLoading(false);
    });
    return () => {
      mounted = false;
    };
  }, []);

  if (loading || !analytics) {
    return <div className="text-sm text-slate-400 py-20 text-center">Loading reports…</div>;
  }

  const statusTotal = analytics.applicationsByStatus.reduce((s, r) => s + r.pct, 0);
  const pipelineSorted = [...analytics.pipeline].sort((a, b) => b.count - a.count);
  const engagementSorted = [...analytics.roleEngagement].sort((a, b) => b.activeUsers - a.activeUsers);
  const engagementAvg = Math.round(
    engagementSorted.reduce((s, r) => s + r.activeUsers, 0) / engagementSorted.length
  );
  const trlSorted = [...analytics.avgTrlByDomain].sort((a, b) => b.trl - a.trl);

  const statusPieData = analytics.applicationsByStatus.map((r) => ({ name: r.label, value: r.pct }));
  const statusColors = [COLORS.blue, COLORS.amber, COLORS.emerald, COLORS.rose, COLORS.slate];
  const solutionPieData = analytics.solutionTypeShare.map((r) => ({ name: r.type, value: r.count }));
  const solutionColors = [COLORS.emerald, COLORS.amber, COLORS.purple];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Reports &amp; Analytics</h1>
        <p className="text-sm text-slate-500">Ecosystem-wide KPIs, pipeline health, and role engagement trends</p>
      </div>

      <KpiStatGrid items={analytics.kpis} />

      <div className="grid lg:grid-cols-3 gap-6">
        {/* 6-Month Trend: challenges/applications/pilots as areas, investment as a dashed line on its own right axis */}
        <Card className="lg:col-span-2">
          <CardHeader title="6-Month Trend" subtitle="Challenges, applications & pilots (left axis) vs. investment (right axis)" />
          <ResponsiveContainer width="100%" height={300}>
            <ComposedChart data={analytics.monthlyTrend} margin={{ top: 8, right: 16, left: -8, bottom: 4 }}>
              <defs>
                <linearGradient id="gradChallenges" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={COLORS.blue} stopOpacity={0.3} />
                  <stop offset="95%" stopColor={COLORS.blue} stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gradApplications" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={COLORS.indigo} stopOpacity={0.3} />
                  <stop offset="95%" stopColor={COLORS.indigo} stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gradPilots" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={COLORS.emerald} stopOpacity={0.3} />
                  <stop offset="95%" stopColor={COLORS.emerald} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid vertical={false} stroke={COLORS.grid} />
              <XAxis dataKey="month" tick={axisTick} />
              <YAxis yAxisId="left" tick={axisTick} />
              <YAxis yAxisId="right" orientation="right" tick={axisTick} />
              <Tooltip />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Area yAxisId="left" type="monotone" dataKey="challenges" name="Challenges" stroke={COLORS.blue} fill="url(#gradChallenges)" strokeWidth={2} />
              <Area yAxisId="left" type="monotone" dataKey="applications" name="Applications" stroke={COLORS.indigo} fill="url(#gradApplications)" strokeWidth={2} />
              <Area yAxisId="left" type="monotone" dataKey="pilots" name="Pilots" stroke={COLORS.emerald} fill="url(#gradPilots)" strokeWidth={2} />
              <Line yAxisId="right" type="monotone" dataKey="investmentCr" name="Investment (₹ Cr)" stroke={COLORS.amber} strokeWidth={2} strokeDasharray="5 3" dot={{ r: 3 }} />
            </ComposedChart>
          </ResponsiveContainer>
        </Card>

        {/* Applications by Status — donut */}
        <Card>
          <CardHeader title="Applications by Status" subtitle={`${statusTotal}% of pipeline`} />
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={statusPieData} dataKey="value" nameKey="name" innerRadius="55%" outerRadius="85%" paddingAngle={2}>
                {statusPieData.map((_, i) => (
                  <Cell key={i} fill={statusColors[i % statusColors.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value: number) => [`${value}%`, '']} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Innovation Pipeline — sorted horizontal bar */}
        <Card>
          <CardHeader title="Innovation Pipeline" subtitle="Sorted by stage volume" />
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={pipelineSorted} layout="vertical" margin={{ top: 4, right: 24, left: 4, bottom: 4 }}>
              <CartesianGrid horizontal={false} stroke={COLORS.grid} />
              <XAxis type="number" tick={axisTick} />
              <YAxis type="category" dataKey="stage" tick={axisTick} width={130} />
              <Tooltip formatter={(value: number) => [`${value} records`, '']} />
              <Bar dataKey="count" fill={COLORS.blue} radius={[0, 4, 4, 0]} barSize={18} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Solution Pool by Provider Type — pie */}
        <Card>
          <CardHeader title="Solution Pool by Provider Type" />
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={solutionPieData} dataKey="value" nameKey="name" outerRadius="80%" label={(e) => `${e.name}: ${e.value}`}>
                {solutionPieData.map((_, i) => (
                  <Cell key={i} fill={solutionColors[i % solutionColors.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value: number) => [`${value} solutions`, '']} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Role Engagement — sorted column chart with an average reference line */}
        <Card>
          <CardHeader title="Role Engagement" subtitle="Active users this month, dashed line marks the average" />
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={engagementSorted} margin={{ top: 8, right: 8, left: 0, bottom: 4 }}>
              <CartesianGrid vertical={false} stroke={COLORS.grid} />
              <XAxis dataKey="role" tick={axisTick} />
              <YAxis tick={axisTick} />
              <Tooltip formatter={(value: number) => [`${value} active users`, '']} />
              <ReferenceLine y={engagementAvg} stroke={COLORS.rose} strokeDasharray="5 3" label={{ value: `Avg ${engagementAvg}`, position: 'insideTopRight', fontSize: 10, fill: COLORS.rose }} />
              <Bar dataKey="activeUsers" fill={COLORS.indigo} radius={[4, 4, 0, 0]} barSize={32} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Average TRL by Domain — sorted horizontal bar */}
        <Card>
          <CardHeader title="Average TRL by Domain" subtitle="Technology Readiness Level of matched solutions" />
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={trlSorted} layout="vertical" margin={{ top: 4, right: 24, left: 4, bottom: 4 }}>
              <CartesianGrid horizontal={false} stroke={COLORS.grid} />
              <XAxis type="number" domain={[0, 9]} tick={axisTick} />
              <YAxis type="category" dataKey="domain" tick={axisTick} width={120} />
              <Tooltip formatter={(value: number) => [value.toFixed(1), 'Avg TRL']} />
              <Bar dataKey="trl" fill={COLORS.purple} radius={[0, 4, 4, 0]} barSize={18} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </div>
  );
}
