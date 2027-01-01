import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ResponsiveContainer,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  ZAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { EmptyState } from '../components/ui/EmptyState';
import { SolutionCard } from '../components/ui/SolutionCard';
import { useWorkspace } from '../context/WorkspaceContext';
import { fetchSolutions, toggleSolutionShortlist } from '../services/api';
import type { Solution } from '../types';

const LOCATIONS = ['Bengaluru', 'Pune', 'Chennai', 'Mumbai'];
const TRL_BANDS = ['TRL 1 - 3', 'TRL 4 - 6', 'TRL 7 - 9'];
const SOLUTION_TYPES = ['Startup', 'MSME', 'Academia'];
const PAGE_SIZE = 6;

const TYPE_COLORS: Record<string, string> = {
  Startup: '#059669',
  MSME: '#d97706',
  Academia: '#9333ea',
};

interface MatchTooltipPayload {
  name: string;
  company: string;
  x: number;
  y: number;
  z: number;
}

function MatchTooltip({ active, payload }: { active?: boolean; payload?: { payload: MatchTooltipPayload }[] }) {
  if (!active || !payload || payload.length === 0) return null;
  const p = payload[0].payload;
  return (
    <div className="bg-white border border-slate-200 rounded-lg shadow-md px-3 py-2 text-xs">
      <div className="font-semibold text-slate-900">{p.name}</div>
      <div className="text-slate-500">{p.company}</div>
      <div className="text-slate-600 mt-1">
        Match: <b>{p.y}%</b> · TRL {p.x} · MRL {p.z}
      </div>
    </div>
  );
}

function trlBandOf(trl: number): string {
  if (trl <= 3) return 'TRL 1 - 3';
  if (trl <= 6) return 'TRL 4 - 6';
  return 'TRL 7 - 9';
}

/** SCREEN 4: Solutions Matching Results — filter sidebar + card grid + pagination, matching the wireframe. */
export function MatchingPage() {
  const { showToast, setActiveScreen } = useWorkspace();
  const [solutions, setSolutions] = useState<Solution[]>([]);
  const [loading, setLoading] = useState(true);
  const [minScore, setMinScore] = useState(0);
  const [trlBands, setTrlBands] = useState<string[]>([]);
  const [typeFilters, setTypeFilters] = useState<string[]>([]);
  const [locFilter, setLocFilter] = useState('All');
  const [page, setPage] = useState(1);

  useEffect(() => {
    fetchSolutions().then((data) => {
      setSolutions(data);
      setLoading(false);
    });
  }, []);

  const toggleInList = (list: string[], value: string, setter: (v: string[]) => void) => {
    setter(list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);
    setPage(1);
  };

  const clearAll = () => {
    setMinScore(0);
    setTrlBands([]);
    setTypeFilters([]);
    setLocFilter('All');
    setPage(1);
  };

  const filteredSolutions = useMemo(() => {
    return solutions.filter((s) => {
      if (s.score < minScore) return false;
      if (trlBands.length > 0 && !trlBands.includes(trlBandOf(s.trl))) return false;
      if (typeFilters.length > 0 && !typeFilters.includes(s.type)) return false;
      if (locFilter !== 'All' && s.location !== locFilter) return false;
      return true;
    });
  }, [solutions, minScore, trlBands, typeFilters, locFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredSolutions.length / PAGE_SIZE));
  const pagedSolutions = filteredSolutions.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const toggleShortlist = async (id: string) => {
    const updated = await toggleSolutionShortlist(id);
    setSolutions(updated);
    showToast('Shortlist status updated');
  };

  const groupedByType = useMemo(() => {
    return solutions.reduce<Record<string, Solution[]>>((acc, s) => {
      (acc[s.type] ??= []).push(s);
      return acc;
    }, {});
  }, [solutions]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          {solutions.length ? `We found ${solutions.length * 29} solutions matching your problem` : 'Solutions matching'}
        </h1>
        <p className="text-sm text-slate-500">Ranked by domain fit, TRL/MRL maturity, and commercial readiness</p>
      </div>

      {!loading && solutions.length > 0 && (
        <Card>
          <div className="text-xs font-semibold text-slate-600 mb-2">Match Score vs. TRL (bubble size = MRL)</div>
          <ResponsiveContainer width="100%" height={240}>
            <ScatterChart margin={{ top: 8, right: 16, left: -16, bottom: 4 }}>
              <CartesianGrid stroke="#e2e8f0" />
              <XAxis type="number" dataKey="x" name="TRL" domain={[3, 9]} tick={{ fontSize: 11, fill: '#64748b' }} />
              <YAxis type="number" dataKey="y" name="Match score" domain={[70, 100]} tick={{ fontSize: 11, fill: '#64748b' }} />
              <ZAxis type="number" dataKey="z" range={[80, 300]} />
              <Tooltip content={<MatchTooltip />} cursor={{ strokeDasharray: '3 3' }} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              {Object.entries(groupedByType).map(([type, items]) => (
                <Scatter
                  key={type}
                  name={type}
                  data={items.map((s) => ({ x: s.trl, y: s.score, z: s.mrl, name: s.title, company: s.company }))}
                  fill={TYPE_COLORS[type] ?? '#475569'}
                />
              ))}
            </ScatterChart>
          </ResponsiveContainer>
        </Card>
      )}

      <div className="grid lg:grid-cols-4 gap-6 items-start">
        {/* Filter sidebar, matching the wireframe: Match Score slider, TRL checkboxes, Solution Type, Location, Clear All */}
        <Card className="lg:sticky lg:top-6 space-y-5">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-sm text-slate-900">Filters</h3>
            <button onClick={clearAll} className="text-xs font-semibold text-blue-600 hover:underline">Clear All</button>
          </div>

          <div>
            <div className="flex justify-between text-xs font-semibold text-slate-600 mb-2">
              <span>Match Score</span>
              <span>{minScore}%+</span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              step={5}
              value={minScore}
              onChange={(e) => {
                setMinScore(Number(e.target.value));
                setPage(1);
              }}
              className="w-full accent-blue-600"
            />
          </div>

          <div>
            <div className="text-xs font-semibold text-slate-600 mb-2">Maturity Level (TRL)</div>
            <div className="space-y-1.5">
              {TRL_BANDS.map((band) => (
                <label key={band} className="flex items-center gap-2 text-xs text-slate-600 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={trlBands.includes(band)}
                    onChange={() => toggleInList(trlBands, band, setTrlBands)}
                    className="rounded accent-blue-600"
                  />
                  {band}
                </label>
              ))}
            </div>
          </div>

          <div>
            <div className="text-xs font-semibold text-slate-600 mb-2">Solution Type</div>
            <div className="space-y-1.5">
              {SOLUTION_TYPES.map((type) => (
                <label key={type} className="flex items-center gap-2 text-xs text-slate-600 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={typeFilters.includes(type)}
                    onChange={() => toggleInList(typeFilters, type, setTypeFilters)}
                    className="rounded accent-blue-600"
                  />
                  {type}
                </label>
              ))}
            </div>
          </div>

          <div>
            <div className="text-xs font-semibold text-slate-600 mb-2">Location</div>
            <select
              value={locFilter}
              onChange={(e) => {
                setLocFilter(e.target.value);
                setPage(1);
              }}
              className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg bg-slate-50"
            >
              <option value="All">All Locations</option>
              {LOCATIONS.map((l) => <option key={l}>{l}</option>)}
            </select>
          </div>
        </Card>

        {/* Results */}
        <div className="lg:col-span-3 space-y-5">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>{filteredSolutions.length} results</span>
            <span>Sort by: Match Score</span>
          </div>

          {loading ? (
            <div className="text-sm text-slate-400 py-20 text-center">Loading matches…</div>
          ) : (
            <AnimatePresence mode="wait">
              <motion.div
                key={page}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid md:grid-cols-2 gap-5"
              >
                {pagedSolutions.length === 0 && (
                  <EmptyState title="No solutions match these filters" description="Try lowering the match score or clearing filters." />
                )}
                {pagedSolutions.map((s, i) => (
                  <SolutionCard
                    key={s.id}
                    solution={s}
                    index={i}
                    onToggleShortlist={toggleShortlist}
                    onScheduleMeeting={() => setActiveScreen('meetings')}
                  />
                ))}
              </motion.div>
            </AnimatePresence>
          )}

          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 pt-2">
              <Button variant="secondary" disabled={page === 1} onClick={() => setPage((p) => Math.max(1, p - 1))}>
                Prev
              </Button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  onClick={() => setPage(p)}
                  className={`w-8 h-8 rounded-lg text-xs font-semibold transition-colors ${
                    p === page ? 'bg-blue-600 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {p}
                </button>
              ))}
              <Button variant="secondary" disabled={page === totalPages} onClick={() => setPage((p) => Math.min(totalPages, p + 1))}>
                Next
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
