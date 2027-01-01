import React, { useState } from 'react';
import { ROLE_LIST, ROLES } from '../config/roles';
import { getIcon } from '../config/icons';
import { useAuth } from '../context/AuthContext';
import { listDemoAccounts } from '../services/api';
import type { RoleId } from '../types';
import { Button } from '../components/ui/Button';

/**
 * SCREEN 1: Role-Based Login / Landing Page.
 *
 * Matches the wireframe's "Choose your role to get started" layout, but the
 * login form now actually authenticates (against the dummy mock API in
 * services/api.ts). Picking a role card pre-fills that role's demo account
 * so reviewers can explore every workspace in one click, or type their own
 * email/password to simulate a real login.
 */
export function LoginPage() {
  const { login, register, error, clearError, isLoading } = useAuth();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [selectedRole, setSelectedRole] = useState<RoleId>('industry');
  const [email, setEmail] = useState('industry@deep.demo');
  const [password, setPassword] = useState('deep@123');
  const [name, setName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showDemoHelp, setShowDemoHelp] = useState(false);

  const SparklesIcon = getIcon('Sparkles');
  const ArrowRightIcon = getIcon('ArrowRight');
  const EyeIcon = getIcon('Eye');
  const EyeOffIcon = getIcon('EyeOff');
  const LockIcon = getIcon('Lock');
  const MailIcon = getIcon('Mail');

  const demoAccounts = listDemoAccounts();

  const pickRole = (role: RoleId) => {
    setSelectedRole(role);
    const acct = demoAccounts.find((a) => a.role === role);
    if (acct && mode === 'login') {
      setEmail(acct.email);
      setPassword(acct.password);
    }
    clearError();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();
    try {
      if (mode === 'login') {
        await login({ email, password, role: selectedRole });
      } else {
        await register(name, email, selectedRole);
      }
    } catch {
      // error state is surfaced via useAuth().error
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Top nav bar matching wireframe: IVDP | About Us / Solutions / Resources / Success Stories / Pricing | Login / Register */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center font-bold text-white">D</div>
            <div>
              <div className="font-bold text-sm tracking-tight leading-tight">IVDP</div>
              <div className="text-[9px] uppercase tracking-wide text-slate-400 leading-tight">Industry Innovation &amp; Commercialization Platform</div>
            </div>
          </div>
          <div className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600">
            <button className="hover:text-slate-900">About Us</button>
            <button className="hover:text-slate-900">Solutions</button>
            <button className="hover:text-slate-900">Resources</button>
            <button className="hover:text-slate-900">Success Stories</button>
            <button className="hover:text-slate-900">Pricing</button>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="secondary"
              onClick={() => {
                setMode('login');
                document.getElementById('auth-panel')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
              }}
              className="text-xs py-1.5"
            >
              Login
            </Button>
            <Button
              onClick={() => {
                setMode('register');
                document.getElementById('auth-panel')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
              }}
              className="text-xs py-1.5"
            >
              Register
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-8 sm:py-12 space-y-10">
        {/* Hero */}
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
          </div>
        </section>

        {/* Ecosystem Metrics Strip */}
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

        <div className="grid lg:grid-cols-5 gap-6">
          {/* Role Selection Grid */}
          <section className="lg:col-span-3">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-slate-900">Choose Your Role to Get Started</h2>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              {ROLE_LIST.map((r) => {
                const RIcon = getIcon(r.iconName);
                const isSelected = selectedRole === r.id;
                return (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => pickRole(r.id)}
                    className={`group bg-white rounded-2xl border p-5 text-left hover:shadow-md transition-all flex flex-col justify-between ${
                      isSelected ? `ring-2 ${r.ringClass}` : 'border-slate-200'
                    }`}
                  >
                    <div>
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${r.softBg}`}>
                        <RIcon className={`w-5 h-5 ${r.textClass}`} />
                      </div>
                      <h3 className="font-bold text-slate-900">{r.label}</h3>
                      <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">{r.desc}</p>
                    </div>
                    <div className={`mt-4 text-xs font-semibold inline-flex items-center gap-1 ${r.textClass}`}>
                      {isSelected ? 'Selected' : 'Select role'}{' '}
                      <ArrowRightIcon className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Trusted Ecosystem Partners */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 mt-6">
              <div className="text-center text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-3">
                Trusted Ecosystem Partners
              </div>
              <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm font-bold text-slate-600">
                {['T-WORKS', 'T-HUB', 'NASSCOM', 'MeitY Startup Hub', 'SIDBI', 'BIRAC', 'DSIR'].map((p) => (
                  <span key={p} className="tracking-wide">{p}</span>
                ))}
              </div>
            </div>
          </section>

          {/* Login / Register Form */}
          <section className="lg:col-span-2">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm sticky top-6">
              <div className="flex items-center gap-2 mb-1">
                <span className={`w-2.5 h-2.5 rounded-full ${ROLES[selectedRole].barClass}`} />
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  {ROLES[selectedRole].label} Workspace
                </span>
              </div>
              <h2 className="text-xl font-bold text-slate-900">
                {mode === 'login' ? 'Login to DEEP' : 'Register as ' + ROLES[selectedRole].label}
              </h2>
              <p className="text-xs text-slate-500 mt-1 mb-4">
                Dummy authentication for this prototype — swap for a real API without touching any screen.
              </p>

              <form onSubmit={handleSubmit} className="space-y-3">
                {mode === 'register' && (
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Organization / Full Name</label>
                    <input
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Acme Manufacturing Ltd."
                      className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-slate-50"
                    />
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Email</label>
                  <div className="relative">
                    <MailIcon className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      required
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full pl-9 pr-3 py-2 text-sm border border-slate-200 rounded-lg bg-slate-50"
                    />
                  </div>
                </div>

                {mode === 'login' && (
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Password</label>
                    <div className="relative">
                      <LockIcon className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        required
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full pl-9 pr-9 py-2 text-sm border border-slate-200 rounded-lg bg-slate-50"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((v) => !v)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                        aria-label="Toggle password visibility"
                      >
                        {showPassword ? <EyeOffIcon className="w-4 h-4" /> : <EyeIcon className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                )}

                {error && (
                  <div className="text-xs font-medium text-rose-700 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2">
                    {error}
                  </div>
                )}

                <Button type="submit" className="w-full" loading={isLoading} variant="primary">
                  {mode === 'login' ? 'Login / Register' : 'Create Account'} <span aria-hidden>→</span>
                </Button>
              </form>

              <div className="flex items-center justify-between mt-4 text-xs">
                <button
                  onClick={() => {
                    setMode(mode === 'login' ? 'register' : 'login');
                    clearError();
                  }}
                  className="text-blue-600 font-semibold hover:underline"
                >
                  {mode === 'login' ? 'New here? Register instead' : 'Already have an account? Login'}
                </button>
                <button onClick={() => setShowDemoHelp((v) => !v)} className="text-slate-400 hover:text-slate-600">
                  Demo credentials
                </button>
              </div>

              {showDemoHelp && (
                <div className="mt-4 border-t border-slate-100 pt-4">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2">
                    Every role shares the password <code className="bg-slate-100 px-1 rounded">deep@123</code>
                  </div>
                  <div className="grid grid-cols-1 gap-1 max-h-40 overflow-y-auto pr-1">
                    {demoAccounts.map((a) => (
                      <button
                        type="button"
                        key={a.email}
                        onClick={() => {
                          setMode('login');
                          pickRole(a.role);
                        }}
                        className="flex items-center justify-between text-xs px-2.5 py-1.5 rounded-lg hover:bg-slate-50 text-left"
                      >
                        <span className="font-medium text-slate-700">{a.label}</span>
                        <span className="text-slate-400">{a.email}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
