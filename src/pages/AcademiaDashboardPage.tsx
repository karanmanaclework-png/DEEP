import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardHeader } from '../components/ui/Card';
import { KpiStatGrid } from '../components/ui/KpiStat';
import { Button } from '../components/ui/Button';
import { getIcon } from '../config/icons';
import { ACADEMIA_KPIS, ACADEMIA_RESEARCH } from '../data/mockData';

const PATHWAY_STAGES = ['Research IP', 'Validation', 'Technology Transfer', 'Industry Pilot', 'Scale'];

const INDUSTRY_REQUESTS = ['AI Vision Inspection', 'Lightweight EV Composite', 'Predictive Maintenance'];

/** SCREEN 10: Academia / Research Dashboard — research-to-market bridge. */
export function AcademiaDashboardPage() {
  const ArrowRightIcon = getIcon('ArrowRight');
  const FileTextIcon = getIcon('FileText');

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Research Commercialization Workspace</h1>
          <p className="text-sm text-slate-500">Connect patents, labs, and research IP with industry needs</p>
        </div>
        <Button iconName="Plus" className="bg-teal-600 hover:bg-teal-700">Upload Research</Button>
      </div>

      <KpiStatGrid items={ACADEMIA_KPIS.map((k) => ({ ...k, tone: 'text-teal-700' }))} columns="grid-cols-2 lg:grid-cols-4" />

      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader title="Recent Research" action={<button className="text-xs font-semibold text-teal-600 hover:underline">View All</button>} />
          <div className="space-y-2">
            {ACADEMIA_RESEARCH.map((r, i) => (
              <motion.div
                key={r}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                whileHover={{ x: 3 }}
                className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-semibold flex items-center gap-2"
              >
                <FileTextIcon className="w-4 h-4 text-teal-600 shrink-0" /> {r}
              </motion.div>
            ))}
          </div>
        </Card>

        <Card>
          <CardHeader title="Industry Requests" subtitle="08 open opportunities" />
          <div className="space-y-2">
            {INDUSTRY_REQUESTS.map((r, i) => (
              <motion.div
                key={r}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                className="p-3 rounded-xl bg-teal-50 border border-teal-100 text-sm font-medium text-teal-900"
              >
                {r}
              </motion.div>
            ))}
          </div>
        </Card>
      </div>

      {/* Collaboration pathway, animated as a connected stage flow */}
      <Card>
        <CardHeader title="Collaboration Opportunities" subtitle="Research IP → validation → technology transfer → pilot" />
        <div className="flex items-center gap-1 overflow-x-auto pb-1">
          {PATHWAY_STAGES.map((stage, idx) => (
            <React.Fragment key={stage}>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.08 }}
                className="flex-1 min-w-[110px] bg-teal-50 border border-teal-100 rounded-xl p-3 text-center"
              >
                <span className="text-xs font-semibold text-teal-800">{stage}</span>
              </motion.div>
              {idx < PATHWAY_STAGES.length - 1 && (
                <ArrowRightIcon className="w-4 h-4 text-teal-300 shrink-0" />
              )}
            </React.Fragment>
          ))}
        </div>
        <div className="flex justify-end mt-4">
          <Button variant="secondary" className="text-xs">View Opportunities</Button>
        </div>
      </Card>
    </div>
  );
}
