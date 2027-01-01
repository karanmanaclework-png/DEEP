import { ROLE_LIST } from '../config/roles';
import { getIcon } from '../config/icons';
import { useWorkspace } from '../context/WorkspaceContext';

/** Post-login landing / role-entry screen, shown at screen id "landing". */
export function HomePage() {
  const { switchRole, setActiveScreen } = useWorkspace();
  const SparklesIcon = getIcon('Sparkles');
  const ArrowRightIcon = getIcon('ArrowRight');

  return (
    <div className="space-y-8">
      <section className="rounded-2xl bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 text-white p-6 sm:p-10 shadow-lg relative overflow-hidden">
        <div className="max-w-3xl relative z-10">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-white/10 text-blue-200 border border-white/15 mb-4">
            <SparklesIcon className="w-3.5 h-3.5" /> Innovation Value Digital Platform (IVDP)
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight">
            Connecting Industry, Startups, Academia &amp; Government
          </h1>
          <p className="mt-3 text-slate-300 text-sm sm:text-base max-w-2xl">
            A demand-led open innovation operating model moving from validated industry problems to prototypes,
            pilots, and measurable commercialization.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              onClick={() => switchRole('industry')}
              className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold inline-flex items-center gap-2 shadow"
            >
              Enter Industry Workspace <ArrowRightIcon className="w-4 h-4" />
            </button>
            <button
              onClick={() => setActiveScreen('challenges')}
              className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-semibold border border-white/15"
            >
              Browse Open Challenges
            </button>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-2 md:grid-cols-5 gap-3 sm:gap-4">
        {[
          { val: '2,500+', label: 'Industries' },
          { val: '18,000+', label: 'Startups & MSMEs' },
          { val: '1,250+', label: 'Academia / Labs' },
          { val: '9,500+', label: 'Mentors & Experts' },
          { val: '3,200+', label: 'Active Collaborations' },
        ].map((m) => (
          <div key={m.label} className="bg-white rounded-xl border border-slate-200 p-4 text-center shadow-sm">
            <div className="text-xl sm:text-2xl font-bold text-slate-900">{m.val}</div>
            <div className="text-xs text-slate-500 mt-1">{m.label}</div>
          </div>
        ))}
      </section>

      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-slate-900">Choose Your Role to Get Started</h2>
          <span className="text-xs text-slate-500">Click any card to jump to its workspace</span>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {ROLE_LIST.map((r) => {
            const RIcon = getIcon(r.iconName);
            return (
              <button
                key={r.id}
                onClick={() => switchRole(r.id)}
                className="group bg-white rounded-2xl border border-slate-200 p-5 text-left hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${r.softBg}`}>
                    <RIcon className={`w-5 h-5 ${r.textClass}`} />
                  </div>
                  <h3 className="font-bold text-slate-900">{r.label}</h3>
                  <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">{r.desc}</p>
                </div>
                <div className={`mt-4 text-xs font-semibold inline-flex items-center gap-1 ${r.textClass}`}>
                  Open Workspace <ArrowRightIcon className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <section className="bg-white rounded-2xl border border-slate-200 p-5">
        <div className="text-center text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-3">
          Trusted Ecosystem Partners
        </div>
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm font-bold text-slate-600">
          {['T-WORKS', 'T-HUB', 'NASSCOM', 'MeitY Startup Hub', 'SIDBI', 'BIRAC', 'DSIR'].map((p) => (
            <span key={p} className="tracking-wide">{p}</span>
          ))}
        </div>
      </section>
    </div>
  );
}
