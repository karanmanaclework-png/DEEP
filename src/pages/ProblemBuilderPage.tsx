import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { StepperWizard } from '../components/ui/StepperWizard';
import { getIcon } from '../config/icons';
import { useWorkspace } from '../context/WorkspaceContext';
import { createProblem, fetchProblems } from '../services/api';
import type { ProblemStatement } from '../types';

const INDUSTRY_OPTIONS = ['Automotive', 'Manufacturing', 'Energy & Power', 'Healthcare'];
const DOMAIN_OPTIONS = ['Smart Manufacturing', 'Supply Chain', 'EV & Battery', 'Sustainability'];
const TRL_OPTIONS = ['TRL 5–8', 'TRL 3–5', 'TRL 7–9'];

const STEPS = ['Basic Details', 'Problem Statement', 'Requirements', 'Maturity & Preferences', 'Review & Publish'];

const STEP_TIPS: Record<number, { title: string; tips: string[] }> = {
  0: {
    title: 'Basic Details',
    tips: [
      'Pick the industry and domain closest to where the problem occurs.',
      'A precise sub-domain narrows the solution pool before matching runs.',
      'Department/function helps reviewers route the request internally.',
    ],
  },
  1: {
    title: 'Problem Statement',
    tips: [
      'Be specific about the problem you want to solve.',
      'Define the expected technology / solution type.',
      'Mention any constraints (environment, scale, compliance).',
    ],
  },
  2: {
    title: 'Requirements',
    tips: [
      'State the measurable business impact you expect.',
      'A numeric target (e.g. "reduce defects by 50%") improves AI matching accuracy.',
    ],
  },
  3: {
    title: 'Maturity & Preferences',
    tips: [
      'Select appropriate maturity level (TRL) for your risk appetite.',
      'Budget and timeline help filter out solutions that can\u2019t meet delivery.',
    ],
  },
  4: {
    title: 'Review & Publish',
    tips: [
      'Double check all fields before publishing — this creates a live challenge visible to providers.',
      'You can still edit details after publishing, but applicants will see the change history.',
    ],
  },
};

/** SCREEN 3: Problem Statement Builder — multi-step wizard matching the wireframe's 5-step flow. */
export function ProblemBuilderPage() {
  const { showToast } = useWorkspace();
  const [problems, setProblems] = useState<ProblemStatement[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [form, setForm] = useState({
    industry: INDUSTRY_OPTIONS[0],
    domain: DOMAIN_OPTIONS[0],
    subDomain: 'Quality Assurance',
    department: 'Quality Control',
    title: '',
    outcome: '',
    trl: TRL_OPTIONS[0],
    budget: '₹50 Lakhs',
    timeline: '6 Months',
    ipTerms: 'Mutual NDA & Joint Pilot IP',
  });

  const LightbulbIcon = getIcon('Sparkles');
  const ArrowRightIcon = getIcon('ArrowRight');
  const ArrowLeftIcon = getIcon('ChevronDown');

  useEffect(() => {
    fetchProblems().then(setProblems);
  }, []);

  const update = (field: keyof typeof form) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const goNext = () => {
    if (step === 1 && !form.title.trim()) {
      showToast('Please enter a problem statement title');
      return;
    }
    setDirection(1);
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
  };

  const goBack = () => {
    setDirection(-1);
    setStep((s) => Math.max(s - 1, 0));
  };

  const handlePublish = async () => {
    if (!form.title.trim()) {
      showToast('Please enter a problem statement title');
      setStep(1);
      return;
    }
    setSubmitting(true);
    try {
      const created = await createProblem(form);
      setProblems((prev) => [created, ...prev]);
      setForm((prev) => ({ ...prev, title: '', outcome: '' }));
      setStep(0);
      showToast('Problem statement published!');
    } finally {
      setSubmitting(false);
    }
  };

  const slideVariants = {
    enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 24 : -24 }),
    center: { opacity: 1, x: 0 },
    exit: (dir: number) => ({ opacity: 0, x: dir > 0 ? -24 : 24 }),
  };

  const currentTip = STEP_TIPS[step];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-slate-900">Create a Demand-Led Use Case</h1>
        <p className="text-sm text-slate-500">Define problem constraints so the platform can match verified solutions.</p>
      </div>

      <Card>
        <StepperWizard steps={STEPS} currentStep={step} />
      </Card>

      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 overflow-hidden">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={step}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-4"
            >
              {step === 0 && (
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Industry</label>
                    <select value={form.industry} onChange={update('industry')} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-slate-50">
                      {INDUSTRY_OPTIONS.map((o) => <option key={o}>{o}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Domain</label>
                    <select value={form.domain} onChange={update('domain')} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-slate-50">
                      {DOMAIN_OPTIONS.map((o) => <option key={o}>{o}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Sub-Domain</label>
                    <input value={form.subDomain} onChange={update('subDomain')} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-slate-50" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Department / Function</label>
                    <input value={form.department} onChange={update('department')} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-slate-50" />
                  </div>
                </div>
              )}

              {step === 1 && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Problem Statement Title</label>
                    <textarea
                      rows={3}
                      value={form.title}
                      onChange={update('title')}
                      placeholder="e.g., Automated detection of micro-scratches on anodized aluminum panels..."
                      className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-slate-50"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Short Description</label>
                    <textarea
                      rows={3}
                      value={form.outcome}
                      onChange={update('outcome')}
                      placeholder="Describe the technical context in 2-3 sentences."
                      className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-slate-50"
                    />
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Business Impact / Objective</label>
                    <textarea
                      rows={3}
                      value={form.outcome}
                      onChange={update('outcome')}
                      placeholder="e.g., Reduce defect escape rate by 50% within 6 months."
                      className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-slate-50"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">IP / NDA Terms</label>
                    <input value={form.ipTerms} onChange={update('ipTerms')} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-slate-50" />
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="grid sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Preferred TRL</label>
                    <select value={form.trl} onChange={update('trl')} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-slate-50">
                      {TRL_OPTIONS.map((o) => <option key={o}>{o}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Budget</label>
                    <input value={form.budget} onChange={update('budget')} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-slate-50" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Timeline</label>
                    <input value={form.timeline} onChange={update('timeline')} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-slate-50" />
                  </div>
                </div>
              )}

              {step === 4 && (
                <div className="space-y-3">
                  <h3 className="text-sm font-bold text-slate-900">Review before publishing</h3>
                  {[
                    ['Industry / Domain', `${form.industry} · ${form.domain} · ${form.subDomain}`],
                    ['Title', form.title || '(not set)'],
                    ['Business Impact', form.outcome || '(not set)'],
                    ['Maturity', form.trl],
                    ['Budget / Timeline', `${form.budget} · ${form.timeline}`],
                    ['IP / NDA', form.ipTerms],
                  ].map(([label, value]) => (
                    <div key={label} className="flex justify-between text-xs p-3 rounded-lg bg-slate-50 border border-slate-200">
                      <span className="font-semibold text-slate-500">{label}</span>
                      <span className="text-slate-800 text-right max-w-[60%]">{value}</span>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          <div className="pt-6 flex justify-between gap-3">
            <Button variant="secondary" onClick={() => showToast('Saved as draft')}>
              Save as Draft
            </Button>
            <div className="flex gap-2">
              {step > 0 && (
                <Button variant="secondary" onClick={goBack}>
                  <ArrowLeftIcon className="w-4 h-4 rotate-90" /> Back
                </Button>
              )}
              {step < STEPS.length - 1 ? (
                <Button onClick={goNext}>
                  Next: {STEPS[step + 1]} <ArrowRightIcon className="w-4 h-4" />
                </Button>
              ) : (
                <Button onClick={handlePublish} loading={submitting}>
                  Publish Problem Statement
                </Button>
              )}
            </div>
          </div>
        </Card>

        <div className="space-y-6">
          {/* Tips panel, matching the wireframe's right-rail guidance */}
          <Card className="bg-blue-50/60 border-blue-100">
            <div className="flex items-center gap-2 mb-3">
              <LightbulbIcon className="w-4 h-4 text-blue-600" />
              <h3 className="text-sm font-bold text-blue-900">Tips: {currentTip.title}</h3>
            </div>
            <ul className="space-y-2">
              {currentTip.tips.map((t, i) => (
                <motion.li
                  key={t}
                  initial={{ opacity: 0, x: 8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="text-xs text-blue-900/80 leading-relaxed flex gap-2"
                >
                  <span className="text-blue-400">•</span> {t}
                </motion.li>
              ))}
            </ul>
          </Card>

          <Card>
            <h2 className="font-bold text-slate-900 mb-3 text-sm">Saved Problem Statements ({problems.length})</h2>
            <div className="space-y-3 max-h-[360px] overflow-y-auto pr-1">
              {problems.map((p) => (
                <div key={p.id} className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="flex justify-between text-[11px] font-semibold text-blue-600 mb-1">
                    <span>{p.id} • {p.industry}</span>
                    <span>{p.trl}</span>
                  </div>
                  <div className="text-xs font-semibold text-slate-900">{p.title}</div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
