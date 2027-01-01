import { Card, CardHeader } from '../components/ui/Card';
import { KpiStatGrid } from '../components/ui/KpiStat';
import { DonutChart, CHART_COLORS } from '../components/ui/Charts';
import { getIcon } from '../config/icons';
import { MENTOR_KPIS, MENTOR_MENTEES, MENTOR_SCHEDULE } from '../data/mockData';

/** SCREEN 8: Mentor Dashboard — counsel teams, review readiness gaps & track impact. */
export function MentorDashboardPage() {
  const StarIcon = getIcon('Star');

  const ratingKpi = MENTOR_KPIS.find((k) => k.label === 'Rating');
  const ratingValue = ratingKpi ? parseFloat(ratingKpi.val) : 4.8;
  const ratingPct = Math.round((ratingValue / 5) * 100);

  const impactDonutData = [
    { name: 'Impact score', value: ratingPct },
    { name: 'Remaining', value: 100 - ratingPct },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Mentor Workspace</h1>
        <p className="text-sm text-slate-500">Counsel teams, review readiness gaps &amp; track impact</p>
      </div>

      <KpiStatGrid items={MENTOR_KPIS.map((k) => ({ ...k, tone: 'text-purple-700' }))} columns="grid-cols-2 lg:grid-cols-4" />

      <div className="grid lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader title="My Mentees" />
          {MENTOR_MENTEES.map((m) => (
            <div key={m} className="p-3 mb-2 rounded-xl bg-slate-50 border border-slate-200 flex justify-between text-sm">
              <span className="font-medium">{m}</span>
              <span className="text-xs font-semibold text-emerald-600">Active</span>
            </div>
          ))}
        </Card>

        <Card>
          <CardHeader title="Today's Schedule" />
          {MENTOR_SCHEDULE.map((s) => (
            <div key={s} className="p-3 mb-2 rounded-xl bg-purple-50 text-purple-900 text-xs font-medium">{s}</div>
          ))}
        </Card>

        {/* Mentor Impact as a donut gauge with a star rating, matching the wireframe's circular indicator */}
        <Card className="flex flex-col items-center justify-center text-center">
          <CardHeader title="Mentor Impact" />
          <DonutChart
            data={impactDonutData}
            colors={[CHART_COLORS.purple, '#e2e8f0']}
            centerLabel={`${ratingValue.toFixed(1)}`}
            height={140}
          />
          <div className="flex items-center justify-center gap-0.5 mt-1">
            {[1, 2, 3, 4, 5].map((i) => (
              <StarIcon
                key={i}
                className={`w-3.5 h-3.5 ${i <= Math.round(ratingValue) ? 'text-amber-400 fill-amber-400' : 'text-slate-200 fill-slate-200'}`}
              />
            ))}
          </div>
          <div className="text-xs text-slate-500 mt-2">18 total mentees · 75 hrs contributed</div>
        </Card>
      </div>
    </div>
  );
}
