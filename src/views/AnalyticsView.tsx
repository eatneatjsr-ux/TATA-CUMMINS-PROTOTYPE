import React from 'react';
import { useSafetyData } from '../context/SafetyDataContext';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import {
  BarChart3,
  TrendingUp,
  Award,
  ShieldCheck,
  Activity,
  Layers,
} from 'lucide-react';

export const AnalyticsView: React.FC = () => {
  const { kpiMetrics, hazards, nearMisses, incidents, correctiveActions } = useSafetyData();

  // Monthly trend data
  const monthlyTrendData = [
    { month: 'Nov', nearMisses: 24, safeObservations: 88, incidents: 1 },
    { month: 'Dec', nearMisses: 31, safeObservations: 95, incidents: 0 },
    { month: 'Jan', nearMisses: 38, safeObservations: 112, incidents: 0 },
    { month: 'Feb', nearMisses: 42, safeObservations: 128, incidents: 1 },
    { month: 'Mar', nearMisses: 48, safeObservations: 140, incidents: 0 },
    { month: 'Apr (MTD)', nearMisses: nearMisses.length + 20, safeObservations: 92, incidents: incidents.length },
  ];

  // Department Breakdown
  const departmentData = [
    { name: 'Engine Assembly', hazards: 8, capas: 6, score: 94 },
    { name: 'Machining', hazards: 5, capas: 4, score: 91 },
    { name: 'Dyno Testing', hazards: 3, capas: 2, score: 98 },
    { name: 'Logistics', hazards: 6, capas: 5, score: 89 },
    { name: 'Facilities', hazards: 4, capas: 3, score: 96 },
  ];

  // Hazard Category distribution
  const categoryData = [
    { name: 'LOTO & Electrical', value: 30, color: '#f59e0b' },
    { name: 'Lifting & Rigging', value: 25, color: '#38bdf8' },
    { name: 'Machine Guarding', value: 20, color: '#ec4899' },
    { name: 'Chemicals & SDS', value: 15, color: '#10b981' },
    { name: 'Ergonomics', value: 10, color: '#818cf8' },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/80 border border-slate-800 p-4 rounded-2xl">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">
              ENTERPRISE HSE ANALYTICS & EXECUTIVE INTELLIGENCE
            </span>
            <span className="text-[10px] px-2 py-0.2 rounded bg-slate-800 text-slate-400 font-mono border border-slate-700">
              LEADING VS LAGGING
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight mt-1">
            Plant Safety Analytics & KPI Performance
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Proactive safety trends, leading indicator ratios, risk heat distributions, and department scorecards.
          </p>
        </div>
      </div>

      {/* Top 4 KPI Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800">
          <div className="text-[11px] font-mono text-slate-400 uppercase">SAFE WORK DAYS</div>
          <div className="text-3xl font-black text-emerald-400 mt-1">{kpiMetrics.daysWithoutLTI}</div>
          <div className="text-[10px] text-slate-500 mt-0.5">Target: 365 Days Continuous</div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800">
          <div className="text-[11px] font-mono text-slate-400 uppercase">LEADING INDICATOR RATIO</div>
          <div className="text-3xl font-black text-cyan-400 mt-1">{kpiMetrics.nearMissToIncidentRatio}:1</div>
          <div className="text-[10px] text-slate-500 mt-0.5">Near Misses per Incident</div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800">
          <div className="text-[11px] font-mono text-slate-400 uppercase">CAPA ON-TIME CLOSURE</div>
          <div className="text-3xl font-black text-amber-400 mt-1">{kpiMetrics.capaClosureRate}%</div>
          <div className="text-[10px] text-slate-500 mt-0.5">Zero High-Risk Overdue</div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800">
          <div className="text-[11px] font-mono text-slate-400 uppercase">TRAINING COMPLIANCE</div>
          <div className="text-3xl font-black text-blue-400 mt-1">{kpiMetrics.trainingComplianceRate}%</div>
          <div className="text-[10px] text-slate-500 mt-0.5">Plant-wide Workforce Certified</div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart 1: Leading Indicators Trend */}
        <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-cyan-400" />
              <span>Leading Safety Indicators vs Incidents (6-Month Trend)</span>
            </h3>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyTrendData}>
                <defs>
                  <linearGradient id="colorObs" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorNM" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#38bdf8" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px' }}
                  labelStyle={{ color: '#fff', fontWeight: 'bold' }}
                />
                <Legend wrapperStyle={{ fontSize: '11px' }} />
                <Area type="monotone" dataKey="safeObservations" name="Safe BBS Observations" stroke="#10b981" fill="url(#colorObs)" />
                <Area type="monotone" dataKey="nearMisses" name="Near Miss Reports" stroke="#38bdf8" fill="url(#colorNM)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Category Breakdown */}
        <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Layers className="w-4 h-4 text-amber-400" />
              <span>Hazards Distribution by Critical Safety Category</span>
            </h3>
          </div>

          <div className="h-64 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={85}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Legend wrapperStyle={{ fontSize: '11px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 3: Department Scorecard */}
        <div className="lg:col-span-2 p-5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-emerald-400" />
              <span>Operational Area Safety Compliance & Action Index</span>
            </h3>
          </div>

          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={departmentData}>
                <XAxis dataKey="name" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px' }}
                  labelStyle={{ color: '#fff' }}
                />
                <Legend wrapperStyle={{ fontSize: '11px' }} />
                <Bar dataKey="hazards" name="Identified Hazards" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                <Bar dataKey="capas" name="Closed CAPA Actions" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
