import { Card, CardHeader } from '../components/ui/Card';
import { KpiStatGrid } from '../components/ui/KpiStat';
import { Button } from '../components/ui/Button';
import { DonutChart, ReadinessRadarChart } from '../components/ui/Charts';
import { useWorkspace } from '../context/WorkspaceContext';
import { STARTUP_APPLICATIONS, STARTUP_KPIS, STARTUP_READINESS } from '../data/mockData';

// Role accent (wireframe: Startup = purple). Full class strings so Tailwind can detect them.
const ACCENT = {
  text: 'text-purple-600',
  textStrong: 'text-purple-700',
  bgSoft: 'bg-purple-100',
  link: 'text-purple-600 hover:text-purple-700 hover:underline',
  chart: '#7c3aed', // purple-600, for the donut fill
};

// Status pill colours per application status.
const STATUS_STYLES: Record<string, string> = {
  'Under Review': 'bg-amber-100 text-amber-700',
  Shortlisted: 'bg-blue-100 text-blue-700',
  Applied: 'bg-slate-200 text-slate-700',
  Rejected: 'bg-red-100 text-red-700',
  Accepted: 'bg-emerald-100 text-emerald-700',
};

/** SCREEN 7: Startup Dashboard — readiness, applications & commercialization tracker. */
export function StartupDashboardPage() {
  const { showToast } = useWorkspace();

  const profileKpi = STARTUP_KPIS.find((k) => k.label === 'Profile Strength');
  const profilePct = profileKpi ? parseInt(profileKpi.val, 10) || 0 : 0;

  const profileDonutData = [
    { name: 'Profile', value: profilePct },
    { name: 'Remaining', value: Math.max(0, 100 - profilePct) },
  ];

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-slate-900">TechNova Solutions Pvt. Ltd.</h1>
        <p className="text-sm text-slate-500">Startup readiness, applications &amp; commercialization tracker</p>
      </header>

      {/* Single responsive KPI strip: 2 cols on mobile, 5 on desktop (matches wireframe) */}
      <section aria-label="Key metrics">
        <KpiStatGrid
          items={STARTUP_KPIS.map((k) => ({ ...k, tone: k.tone ?? ACCENT.textStrong }))}
          columns="grid-cols-2 lg:grid-cols-5"
        />
      </section>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Applications list */}
        <Card className="min-w-0 lg:col-span-2">
          <CardHeader
            title="My Applications"
            action={
              <button
                type="button"
                onClick={() => showToast('Opening all applications')}
                className={`text-xs font-semibold ${ACCENT.link}`}
              >
                View All Applications
              </button>
            }
          />

          {STARTUP_APPLICATIONS.length === 0 ? (
            <p className="py-8 text-center text-sm text-slate-500">No applications yet.</p>
          ) : (
            <ul className="space-y-3">
              {STARTUP_APPLICATIONS.map((a) => (
                <li
                  key={`${a.name}-${a.org}`}
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5"
                >
                  <div className="min-w-0">
                    <div className="truncate text-sm font-semibold text-slate-900">{a.name}</div>
                    <div className="truncate text-xs text-slate-500">{a.org}</div>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${
                      STATUS_STYLES[a.status] ?? 'bg-slate-200 text-slate-700'
                    }`}
                  >
                    {a.status}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </Card>

        {/* Profile strength */}
        <Card className="flex flex-col items-center justify-center text-center">
          <CardHeader title="Profile Strength" />
          <DonutChart
            data={profileDonutData}
            colors={[ACCENT.chart, '#e2e8f0']}
            centerLabel={`${profilePct}%`}
            height={150}
          />
          <p className="mb-4 mt-2 text-xs text-slate-500">Product commercialization readiness</p>
          <Button onClick={() => showToast('Opening your profile')} className="w-full">
            View Profile
          </Button>
        </Card>
      </div>

      {/* Readiness overview */}
      <Card>
        <CardHeader
          title="Readiness Overview"
          subtitle="Technology · Market · Team · Manufacturing · Finance vs. industry average"
        />
        <div className="w-full min-w-0">
          <ReadinessRadarChart data={STARTUP_READINESS} height={300} />
        </div>
      </Card>
    </div>
  );
}