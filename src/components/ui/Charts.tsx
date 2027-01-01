import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  AreaChart,
  Area,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from 'recharts';

// Shared palette so every chart matches the app's Tailwind colors instead of
// Recharts' defaults.
export const CHART_COLORS = {
  blue: '#2563eb',
  indigo: '#4f46e5',
  purple: '#9333ea',
  emerald: '#059669',
  amber: '#d97706',
  rose: '#e11d48',
  slate: '#64748b',
  grid: '#e2e8f0',
};

export const DONUT_PALETTE = [CHART_COLORS.blue, CHART_COLORS.amber, CHART_COLORS.emerald, CHART_COLORS.rose, CHART_COLORS.slate];

const axisTick = { fontSize: 11, fill: CHART_COLORS.slate };

interface DonutDatum {
  name: string;
  value: number;
}

interface DonutChartProps {
  data: DonutDatum[];
  height?: number;
  colors?: string[];
  centerLabel?: string;
  valueSuffix?: string;
}

/** Compact donut chart — used for "Applications by Status", funding share, etc. */
export function DonutChart({ data, height = 200, colors = DONUT_PALETTE, centerLabel, valueSuffix = '%' }: DonutChartProps) {
  return (
    <div className="relative" style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" innerRadius="55%" outerRadius="85%" paddingAngle={2}>
            {data.map((_, i) => (
              <Cell key={i} fill={colors[i % colors.length]} />
            ))}
          </Pie>
          <Tooltip formatter={(value: number) => [`${value}${valueSuffix}`, '']} />
        </PieChart>
      </ResponsiveContainer>
      {centerLabel && (
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="text-lg font-bold text-slate-900">{centerLabel}</span>
        </div>
      )}
    </div>
  );
}

interface BarDatum {
  name: string;
  value: number;
}

interface HorizontalBarChartProps {
  data: BarDatum[];
  height?: number;
  color?: string;
  unit?: string;
  domainMax?: number;
}

/** Horizontal bar chart — used for match scores, TRL comparisons, etc. */
export function HorizontalBarChart({ data, height = 220, color = CHART_COLORS.blue, unit = '%', domainMax }: HorizontalBarChartProps) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data} layout="vertical" margin={{ top: 4, right: 24, left: 4, bottom: 4 }}>
        <CartesianGrid horizontal={false} stroke={CHART_COLORS.grid} />
        <XAxis type="number" domain={[0, domainMax ?? 'dataMax']} tick={axisTick} unit={unit} />
        <YAxis type="category" dataKey="name" tick={axisTick} width={140} />
        <Tooltip formatter={(value: number) => [`${value}${unit}`, '']} />
        <Bar dataKey="value" fill={color} radius={[0, 4, 4, 0]} barSize={18} />
      </BarChart>
    </ResponsiveContainer>
  );
}

interface ColumnDatum {
  name: string;
  value: number;
}

interface ColumnChartProps {
  data: ColumnDatum[];
  height?: number;
  color?: string;
  unit?: string;
}

/** Vertical column chart — used for investment overview, engagement, etc. */
export function ColumnChart({ data, height = 220, color = CHART_COLORS.amber, unit = '' }: ColumnChartProps) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 4 }}>
        <CartesianGrid vertical={false} stroke={CHART_COLORS.grid} />
        <XAxis dataKey="name" tick={axisTick} />
        <YAxis tick={axisTick} />
        <Tooltip formatter={(value: number) => [`${unit}${value}`, '']} />
        <Bar dataKey="value" fill={color} radius={[4, 4, 0, 0]} barSize={28} />
      </BarChart>
    </ResponsiveContainer>
  );
}

interface TrendSeries {
  key: string;
  color: string;
  label: string;
}

interface TrendAreaChartProps {
  data: Record<string, string | number>[];
  series: TrendSeries[];
  height?: number;
  xKey?: string;
}

/** Multi-series area/line trend chart — used for the Investment / 6-month trend panel. */
export function TrendAreaChart({ data, series, height = 220, xKey = 'month' }: TrendAreaChartProps) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <AreaChart data={data} margin={{ top: 8, right: 16, left: -12, bottom: 4 }}>
        <defs>
          {series.map((s) => (
            <linearGradient key={s.key} id={`grad-${s.key}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={s.color} stopOpacity={0.3} />
              <stop offset="95%" stopColor={s.color} stopOpacity={0} />
            </linearGradient>
          ))}
        </defs>
        <CartesianGrid vertical={false} stroke={CHART_COLORS.grid} />
        <XAxis dataKey={xKey} tick={axisTick} />
        <YAxis tick={axisTick} />
        <Tooltip />
        {series.map((s) => (
          <Area
            key={s.key}
            type="monotone"
            dataKey={s.key}
            name={s.label}
            stroke={s.color}
            fill={`url(#grad-${s.key})`}
            strokeWidth={2}
          />
        ))}
      </AreaChart>
    </ResponsiveContainer>
  );
}

interface RadarDatum {
  dim: string;
  score: number;
  industryAvg?: number;
}

interface ReadinessRadarChartProps {
  data: RadarDatum[];
  height?: number;
  color?: string;
}

/** Radar/spider chart — used for the Startup Dashboard's "Readiness Overview" panel. Renders a second "Industry Avg" series when present in the data. */
export function ReadinessRadarChart({ data, height = 240, color = CHART_COLORS.purple }: ReadinessRadarChartProps) {
  const hasIndustryAvg = data.some((d) => d.industryAvg !== undefined);
  return (
    <ResponsiveContainer width="100%" height={height}>
      <RadarChart data={data} outerRadius="75%">
        <PolarGrid stroke={CHART_COLORS.grid} />
        <PolarAngleAxis dataKey="dim" tick={{ fontSize: 10, fill: CHART_COLORS.slate }} />
        <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fontSize: 9, fill: CHART_COLORS.slate }} />
        <Radar name="Your Score" dataKey="score" stroke={color} fill={color} fillOpacity={0.35} />
        {hasIndustryAvg && (
          <Radar name="Industry Avg" dataKey="industryAvg" stroke={CHART_COLORS.slate} fill={CHART_COLORS.slate} fillOpacity={0.12} strokeDasharray="4 3" />
        )}
        <Tooltip formatter={(value: number) => [`${value}%`, '']} />
        {hasIndustryAvg && <Legend wrapperStyle={{ fontSize: 11 }} />}
      </RadarChart>
    </ResponsiveContainer>
  );
}
