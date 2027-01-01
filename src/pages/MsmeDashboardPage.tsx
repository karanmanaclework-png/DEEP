import { motion } from 'framer-motion';
import { Card, CardHeader } from '../components/ui/Card';
import { KpiStatGrid } from '../components/ui/KpiStat';
import { Button } from '../components/ui/Button';
import { getIcon } from '../config/icons';
import { MSME_CAPABILITIES, MSME_KPIS, MSME_OPPORTUNITIES } from '../data/mockData';

const CAPABILITY_ICONS: Record<string, string> = {
  'CNC Machining': 'Factory',
  'Sheet Metal': 'Layers',
  'Injection Moulding': 'Target',
  'Tool & Die Making': 'Briefcase',
  'Quality Testing': 'ShieldCheck',
  'Surface Treatment': 'Sparkles',
};

/** SCREEN 9: MSME Dashboard — capability discovery & supply-chain pipeline, with icon tiles matching the wireframe. */
export function MsmeDashboardPage() {
  const CalendarIcon = getIcon('Calendar');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Precision Components Pvt. Ltd.</h1>
        <p className="text-sm text-slate-500">MSME capability discovery &amp; supply-chain pipeline</p>
      </div>

      <KpiStatGrid items={MSME_KPIS.map((k) => ({ ...k, tone: 'text-orange-600' }))} columns="grid-cols-2 lg:grid-cols-4" />

      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader
            title="Recent Opportunities"
            action={<button className="text-xs font-semibold text-orange-600 hover:underline">View All Opportunities</button>}
          />
          <div className="space-y-2">
            {MSME_OPPORTUNITIES.map((o, i) => (
              <motion.div
                key={o.name}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ x: 3 }}
                className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex justify-between text-sm"
              >
                <span className="font-semibold">{o.name}</span>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-orange-100 text-orange-700 font-semibold">{o.status}</span>
              </motion.div>
            ))}
          </div>
        </Card>

        <Card>
          <CardHeader
            title="Capabilities Overview"
            action={<button className="text-xs font-semibold text-orange-600 hover:underline">View All</button>}
          />
          {/* Icon tiles, matching the wireframe's "Capabilities Overview: icon tiles" */}
          <div className="grid grid-cols-2 gap-2 mb-5">
            {MSME_CAPABILITIES.map((cap, i) => {
              const Icon = getIcon(CAPABILITY_ICONS[cap] ?? 'Factory');
              return (
                <motion.div
                  key={cap}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.05 }}
                  whileHover={{ y: -2 }}
                  className="flex flex-col items-center justify-center gap-1.5 p-3 rounded-xl bg-orange-50 text-orange-700"
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-[10px] font-medium text-center leading-tight">{cap}</span>
                </motion.div>
              );
            })}
          </div>
          <div className="p-3.5 rounded-xl bg-slate-900 text-white flex items-center gap-3">
            <CalendarIcon className="w-4 h-4 text-orange-400 shrink-0" />
            <div>
              <div className="text-[10px] uppercase tracking-wider text-slate-400">Upcoming Meeting</div>
              <div className="font-semibold text-sm mt-0.5">Energy Division • 24 May, 02:00 PM</div>
            </div>
            <Button variant="secondary" className="ml-auto text-[10px] py-1 px-2.5 bg-white/10 border-white/20 text-white hover:bg-white/20">
              Join
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
