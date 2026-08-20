import React, { useState } from 'react';
import { useSafetyData } from '../context/SafetyDataContext';
import { useAuth } from '../context/AuthContext';
import { DEMO_FACTORY_ZONES } from '../mockData';
import {
  AlertTriangle,
  Eye,
  Activity,
  CheckSquare,
  ShieldCheck,
  Zap,
  Flame,
  Clock,
  ArrowRight,
  Calendar,
  AlertOctagon,
  Sparkles,
  ChevronRight,
  HandMetal,
  ShieldAlert,
  HelpCircle,
  MapPin,
  CheckCircle2,
  Building2,
  Cpu,
  PhoneCall,
  ListChecks,
  Award,
  Radio,
  TrendingUp,
  Droplets,
} from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  AreaChart,
  Area,
} from 'recharts';

interface CommandCenterProps {
  onSelectTab: (tab: string) => void;
  onOpenReportHazard: () => void;
  onOpenStopWork: () => void;
  onToggleCopilot: () => void;
}

export const CommandCenterView: React.FC<CommandCenterProps> = ({
  onSelectTab,
  onOpenReportHazard,
  onOpenStopWork,
  onToggleCopilot,
}) => {
  const { kpiMetrics, hazards, stopWorkReports, factoryZones, correctiveActions } = useSafetyData();
  const { currentUser } = useAuth();
  const [selectedPlantZone, setSelectedPlantZone] = useState<string>('ALL');

  // 6-Month Leading vs Lagging trend for Tata Cummins Jamshedpur
  const trendData = [
    { month: 'Mar', observations: 42, nearMisses: 18, openHazards: 24, incidents: 0 },
    { month: 'Apr', observations: 56, nearMisses: 22, openHazards: 20, incidents: 0 },
    { month: 'May', observations: 68, nearMisses: 25, openHazards: 18, incidents: 0 },
    { month: 'Jun', observations: 84, nearMisses: 29, openHazards: 15, incidents: 0 },
    { month: 'Jul', observations: 110, nearMisses: 34, openHazards: 12, incidents: 0 },
    { month: 'Aug', observations: 142, nearMisses: 38, openHazards: 11, incidents: 0 },
  ];

  const safeHazards = hazards || [];
  const safeStopWork = stopWorkReports || [];
  const safeZones = factoryZones || DEMO_FACTORY_ZONES || [];
  const safeCAPA = correctiveActions || [];

  const activeStopWork = safeStopWork.filter((s) => s.status !== 'CLOSED' && s.status !== 'RESTARTED');
  const recentHazards = safeHazards.slice(0, 5);
  const overdueCAPA = safeCAPA.filter((c) => c.status === 'OVERDUE');

  // LiveSafe 12 Compliance data
  const liveSafeMetrics = [
    { name: 'Machine Guarding', score: 100, status: 'OK' },
    { name: 'LOTO (Energy Isolation)', score: 100, status: 'OK' },
    { name: 'Working at Heights', score: 96, status: 'AUDIT' },
    { name: 'PIV & Forklift Safety', score: 94, status: 'ELEVATED' },
    { name: 'Electrical & 33kV Safety', score: 98, status: 'OK' },
    { name: 'Chemical & Coolant Handling', score: 100, status: 'OK' },
  ];

  return (
    <div className="space-y-4 animate-in fade-in duration-150 select-none pb-8">
      {/* Top Banner: Active Stop Work Emergency Warning if active */}
      {activeStopWork.length > 0 && (
        <div className="p-4 rounded-xl bg-[#EF4444]/15 border border-[#EF4444]/60 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-2xl animate-pulse">
          <div className="flex items-center gap-3">
            <AlertOctagon className="w-6 h-6 text-[#EF4444] shrink-0" />
            <div>
              <div className="text-[10px] font-mono text-[#EF4444] font-black uppercase tracking-widest flex items-center gap-2">
                <span>TCPL STOP-WORK INTERVENTION ACTIVE</span>
                <span className="bg-[#EF4444] text-white text-[9px] px-1.5 py-0.2 rounded font-bold">CRITICAL</span>
              </div>
              <div className="text-sm font-bold text-white mt-0.5">
                {activeStopWork[0].location}: {activeStopWork[0].whyWorkWasStopped}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => onSelectTab('stop_work')}
              className="px-4 py-1.5 rounded-lg bg-[#EF4444] hover:bg-red-600 text-white font-bold text-xs tracking-wider uppercase transition-colors"
            >
              Review SWA Incident &rarr;
            </button>
          </div>
        </div>
      )}

      {/* Plant Operational Context Bar & Filter Strip */}
      <div className="bg-[#121417] border border-white/10 rounded-xl p-3 sm:p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-[#EF4444]/20 border border-[#EF4444]/40 flex items-center justify-center text-[#EF4444] shrink-0">
            <Building2 className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-bold text-white uppercase tracking-tight font-sans">
                Tata Cummins Jamshedpur Works
              </h2>
              <span className="bg-[#22C55E]/15 text-[#22C55E] text-[10px] font-mono font-bold px-2 py-0.5 rounded border border-[#22C55E]/30 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E] animate-ping inline-block"></span>
                ACTIVE OPERATIONS
              </span>
            </div>
            <p className="text-xs text-white/50 font-mono mt-0.5">
              Telco Works, Jamshedpur, Jharkhand &bull; Plant 1 (B-Series/CBM) & Plant 2 (Heavy Duty L9/H2-ICE)
            </p>
          </div>
        </div>

        {/* Plant Zone Quick Switcher */}
        <div className="flex flex-wrap items-center gap-1.5 bg-black/40 p-1 rounded-lg border border-white/5 text-xs font-medium">
          {[
            { id: 'ALL', label: 'All Jamshedpur' },
            { id: 'PLANT1', label: 'Plant 1 (B-Series / CBM)' },
            { id: 'PLANT2', label: 'Plant 2 (Heavy Duty / H2)' },
            { id: 'LOGISTICS', label: 'Gate 4 Logistics & Utilities' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedPlantZone(tab.id)}
              className={`px-3 py-1 rounded-md transition-all cursor-pointer text-[11px] ${
                selectedPlantZone === tab.id
                  ? 'bg-[#F97316] text-black font-bold shadow-md shadow-[#F97316]/20'
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Quick Action HSE Launchpad */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
        <button
          onClick={onOpenReportHazard}
          className="flex items-center gap-2.5 p-3 rounded-xl bg-[#F97316]/10 hover:bg-[#F97316]/20 border border-[#F97316]/30 text-white transition-all text-left group cursor-pointer"
        >
          <div className="w-8 h-8 rounded-lg bg-[#F97316] flex items-center justify-center text-black font-bold shrink-0 group-hover:scale-105 transition-transform">
            <AlertTriangle className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs font-bold text-[#F97316]">Report Hazard</div>
            <div className="text-[10px] text-white/50 font-mono">Find It & Fix It</div>
          </div>
        </button>

        <button
          onClick={onOpenStopWork}
          className="flex items-center gap-2.5 p-3 rounded-xl bg-[#EF4444]/15 hover:bg-[#EF4444]/25 border border-[#EF4444]/40 text-white transition-all text-left group cursor-pointer"
        >
          <div className="w-8 h-8 rounded-lg bg-[#EF4444] flex items-center justify-center text-white font-bold shrink-0 group-hover:scale-105 transition-transform">
            <HandMetal className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs font-bold text-[#EF4444]">Stop Work (SWA)</div>
            <div className="text-[10px] text-white/50 font-mono">Empowered Authority</div>
          </div>
        </button>

        <button
          onClick={() => onSelectTab('checklists')}
          className="flex items-center gap-2.5 p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white transition-all text-left group cursor-pointer"
        >
          <div className="w-8 h-8 rounded-lg bg-[#3B82F6]/20 border border-[#3B82F6]/40 flex items-center justify-center text-[#3B82F6] shrink-0 group-hover:scale-105 transition-transform">
            <ListChecks className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs font-bold text-white">Pre-Shift Check</div>
            <div className="text-[10px] text-white/50 font-mono">CNC & Interlocks</div>
          </div>
        </button>

        <button
          onClick={() => onSelectTab('critical_controls')}
          className="flex items-center gap-2.5 p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white transition-all text-left group cursor-pointer"
        >
          <div className="w-8 h-8 rounded-lg bg-[#EAB308]/20 border border-[#EAB308]/40 flex items-center justify-center text-[#EAB308] shrink-0 group-hover:scale-105 transition-transform">
            <Zap className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs font-bold text-white">LiveSafe 12</div>
            <div className="text-[10px] text-white/50 font-mono">Life Saving Rules</div>
          </div>
        </button>

        <button
          onClick={onToggleCopilot}
          className="flex items-center gap-2.5 p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white transition-all text-left group cursor-pointer"
        >
          <div className="w-8 h-8 rounded-lg bg-[#A855F7]/20 border border-[#A855F7]/40 flex items-center justify-center text-[#A855F7] shrink-0 group-hover:scale-105 transition-transform">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs font-bold text-white">AI Safety Copilot</div>
            <div className="text-[10px] text-white/50 font-mono">TCPL HSE Advisor</div>
          </div>
        </button>

        <button
          onClick={() => onSelectTab('emergency')}
          className="flex items-center gap-2.5 p-3 rounded-xl bg-[#EF4444]/10 hover:bg-[#EF4444]/20 border border-[#EF4444]/30 text-white transition-all text-left group cursor-pointer"
        >
          <div className="w-8 h-8 rounded-lg bg-[#EF4444]/20 border border-[#EF4444]/40 flex items-center justify-center text-[#EF4444] shrink-0 group-hover:scale-105 transition-transform">
            <PhoneCall className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs font-bold text-[#EF4444]">Telco OHC Desk</div>
            <div className="text-[10px] text-white/50 font-mono">Ext. 9110 / 8800</div>
          </div>
        </button>
      </div>

      {/* Main Bento Grid Layout */}
      <div className="grid grid-cols-12 gap-4">
        {/* Bento Tile 1: Live TCPL Plant Health & Vital Records (Hero Tile - 8 cols) */}
        <div className="col-span-12 lg:col-span-8 bg-[#121417] rounded-xl border border-white/10 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-3 text-[10px] text-white/30 font-mono flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#22C55E]"></span>
            <span>TCPL-JSR-NODE-01</span>
          </div>

          <div className="flex flex-col gap-1 z-10">
            <span className="text-[#F97316] text-[10px] uppercase font-bold tracking-widest font-mono">
              Live Plant HSE Pulse &bull; Jamshedpur Operations
            </span>
            <h1 className="text-3xl sm:text-4xl font-light text-white tracking-tight">
              Plant Safety Status{' '}
              <span className="text-[#22C55E] font-bold">NORMAL (ZERO HARM)</span>
            </h1>
            <p className="text-white/70 text-xs mt-1 max-w-md">
              Committed to Zero Harm across all machining cells, B-Series engine lines, and test dyno cells.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 mt-6">
              <div
                onClick={() => onSelectTab('hazards')}
                className="cursor-pointer group bg-white/5 p-2.5 rounded-lg border border-white/5 hover:border-white/20 transition-all"
              >
                <div className="text-2xl font-mono text-[#F97316] font-bold group-hover:scale-105 transition-transform">
                  {kpiMetrics.openHazards < 10 ? `0${kpiMetrics.openHazards}` : kpiMetrics.openHazards}
                </div>
                <div className="text-[10px] uppercase text-white/50 font-bold tracking-wider mt-0.5">
                  Open Hazards
                </div>
                <div className="text-[9px] text-[#EF4444] font-mono">{kpiMetrics.highRiskHazards} Critical / High</div>
              </div>

              <div
                onClick={() => onSelectTab('near_miss')}
                className="cursor-pointer group bg-white/5 p-2.5 rounded-lg border border-white/5 hover:border-white/20 transition-all"
              >
                <div className="text-2xl font-mono text-[#3B82F6] font-bold group-hover:scale-105 transition-transform">
                  {kpiMetrics.nearMisses < 10 ? `0${kpiMetrics.nearMisses}` : kpiMetrics.nearMisses}
                </div>
                <div className="text-[10px] uppercase text-white/50 font-bold tracking-wider mt-0.5">
                  Near Misses
                </div>
                <div className="text-[9px] text-[#3B82F6] font-mono">Tata Find It Fix It</div>
              </div>

              <div
                onClick={() => onSelectTab('observations')}
                className="cursor-pointer group bg-white/5 p-2.5 rounded-lg border border-white/5 hover:border-white/20 transition-all"
              >
                <div className="text-2xl font-mono text-[#22C55E] font-bold group-hover:scale-105 transition-transform">
                  {kpiMetrics.safetyObservations}
                </div>
                <div className="text-[10px] uppercase text-white/50 font-bold tracking-wider mt-0.5">
                  BBS Audits
                </div>
                <div className="text-[9px] text-[#22C55E] font-mono">100% On-Target</div>
              </div>

              <div
                onClick={() => onSelectTab('incidents')}
                className="cursor-pointer group bg-white/5 p-2.5 rounded-lg border border-white/5 hover:border-white/20 transition-all"
              >
                <div className="text-2xl font-mono text-white font-bold group-hover:scale-105 transition-transform">
                  418
                </div>
                <div className="text-[10px] uppercase text-white/50 font-bold tracking-wider mt-0.5">
                  LTI-Free Days
                </div>
                <div className="text-[9px] text-[#22C55E] font-mono">4.82M Safe Hours</div>
              </div>
            </div>
          </div>

          {/* Radial Safety Score Ring Gauge */}
          <div className="relative w-40 h-40 sm:w-44 sm:h-44 flex items-center justify-center shrink-0 self-center">
            <div className="absolute inset-0 rounded-full border-[10px] border-[#22C55E]/15 flex items-center justify-center"></div>
            <div className="absolute inset-0 rounded-full border-t-[10px] border-[#22C55E] animate-pulse"></div>
            <div className="text-center z-10">
              <div className="text-4xl sm:text-5xl font-bold text-[#22C55E] font-mono">
                {kpiMetrics.safeBehaviorRate}%
              </div>
              <div className="text-[10px] uppercase text-white/60 font-bold tracking-wider mt-0.5">
                TCPL Safety Index
              </div>
              <div className="text-[9px] font-mono text-[#22C55E] mt-0.5">TARGET: 100%</div>
            </div>
          </div>
        </div>

        {/* Bento Tile 2: Cummins LiveSafe 12 Critical Controls Barometer (4 cols) */}
        <div className="col-span-12 lg:col-span-4 bg-[#121417] rounded-xl border border-white/10 p-5 flex flex-col justify-between shadow-2xl">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xs font-bold uppercase tracking-widest text-white/50 flex items-center gap-2">
                <Zap className="w-3.5 h-3.5 text-[#F97316]" />
                <span>Cummins LiveSafe 12</span>
              </h3>
              <button
                onClick={() => onSelectTab('critical_controls')}
                className="text-[9px] text-[#F97316] font-mono hover:underline uppercase"
              >
                View All 12 &rarr;
              </button>
            </div>

            <div className="space-y-2.5">
              {liveSafeMetrics.map((item) => (
                <div key={item.name} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-white/80 font-medium truncate">{item.name}</span>
                    <span className={`font-mono text-[11px] font-bold ${item.score === 100 ? 'text-[#22C55E]' : 'text-[#F97316]'}`}>
                      {item.score}%
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${
                        item.score === 100 ? 'bg-[#22C55E]' : 'bg-[#F97316]'
                      }`}
                      style={{ width: `${item.score}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[11px]">
            <span className="text-white/40 font-mono">Shift Safety Audit:</span>
            <span className="text-[#22C55E] font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> 100% Passed Today
            </span>
          </div>
        </div>

        {/* Feature: Live Safety Intelligence & Shift Insights Banner (12 cols) */}
        <div className="col-span-12 bg-gradient-to-r from-[#121417] via-[#1a1714] to-[#121417] rounded-xl border border-[#F97316]/30 p-4 sm:p-5 shadow-2xl relative overflow-hidden">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex items-start sm:items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#F97316]/20 border border-[#F97316]/40 flex items-center justify-center shrink-0">
                <Sparkles className="w-5 h-5 text-[#F97316] animate-pulse" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono text-[#F97316] font-bold uppercase tracking-widest">
                    SHIFT A SAFETY INTELLIGENCE &bull; PREDICTIVE RISK INSIGHTS
                  </span>
                  <span className="bg-[#22C55E]/15 text-[#22C55E] text-[9px] font-mono font-bold px-1.5 py-0.2 rounded border border-[#22C55E]/30">
                    LIVE
                  </span>
                </div>
                <h3 className="text-sm sm:text-base font-bold text-white mt-0.5">
                  High-Risk Shift Handover Briefing & Micro-Risk Forecast
                </h3>
                <p className="text-xs text-white/70 mt-1 max-w-2xl leading-relaxed">
                  Peak traffic forecasted at Gate 4 Logistics (11:00-13:00). High humidity (84%) detected in 33kV switchyard &mdash; daily condensate purging required. 0 unresolved high-risk hazards on shop floor.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 self-start lg:self-center shrink-0">
              <button
                onClick={() => onSelectTab('insights')}
                className="px-4 py-2 bg-[#F97316] hover:bg-[#EA580C] text-black font-bold text-xs uppercase tracking-wider rounded-lg transition-all shadow-md shadow-[#F97316]/20 flex items-center gap-1.5 cursor-pointer active:scale-95"
              >
                <span>Open Intelligence Hub</span>
                <ChevronRight className="w-3.5 h-3.5 stroke-[2.5]" />
              </button>
            </div>
          </div>
        </div>

        {/* Bento Tile 3: Live Plant Zones Matrix (6 TCPL Plant Sections) (12 cols) */}
        <div className="col-span-12 bg-[#121417] rounded-xl border border-white/10 p-5 shadow-2xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
            <div>
              <div className="text-[10px] font-mono text-[#F97316] uppercase font-bold tracking-widest">
                TATA CUMMINS JAMSHEDPUR PLANT ZONES
              </div>
              <h3 className="text-base font-bold text-white mt-0.5">
                Real-Time Shop Floor Risk & Hazard Matrix
              </h3>
            </div>
            <div className="flex items-center gap-3 text-xs font-mono">
              <span className="flex items-center gap-1 text-[#22C55E]">
                <span className="w-2 h-2 rounded-full bg-[#22C55E]"></span> Normal (3)
              </span>
              <span className="flex items-center gap-1 text-[#F97316]">
                <span className="w-2 h-2 rounded-full bg-[#F97316]"></span> Elevated (2)
              </span>
              <span className="flex items-center gap-1 text-[#EF4444]">
                <span className="w-2 h-2 rounded-full bg-[#EF4444]"></span> High Alert (3)
              </span>
              <button
                onClick={() => onSelectTab('map')}
                className="text-[#3B82F6] hover:underline font-bold text-xs"
              >
                Open Full Plant Map &rarr;
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {safeZones.slice(0, 6).map((zone) => {
              const isHigh = zone.riskStatus === 'HIGH_ALERT';
              const isElevated = zone.riskStatus === 'ELEVATED';

              return (
                <div
                  key={zone.id}
                  onClick={() => onSelectTab('map')}
                  className={`p-3.5 rounded-xl border transition-all cursor-pointer flex flex-col justify-between ${
                    isHigh
                      ? 'bg-[#EF4444]/5 border-[#EF4444]/30 hover:border-[#EF4444]/60'
                      : isElevated
                      ? 'bg-[#F97316]/5 border-[#F97316]/30 hover:border-[#F97316]/60'
                      : 'bg-white/5 border-white/10 hover:border-white/20'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[10px] font-mono font-bold text-white/40 uppercase">
                        {zone.id}
                      </span>
                      <span
                        className={`text-[9px] px-1.5 py-0.2 rounded font-mono font-bold uppercase ${
                          isHigh
                            ? 'bg-[#EF4444]/20 text-[#EF4444] border border-[#EF4444]/40'
                            : isElevated
                            ? 'bg-[#F97316]/20 text-[#F97316] border border-[#F97316]/40'
                            : 'bg-[#22C55E]/20 text-[#22C55E] border border-[#22C55E]/40'
                        }`}
                      >
                        {zone.riskStatus.replace('_', ' ')}
                      </span>
                    </div>
                    <h4 className="text-sm font-bold text-white group-hover:text-[#F97316] transition-colors line-clamp-1">
                      {zone.name}
                    </h4>
                    <p className="text-xs text-white/50 mt-1 line-clamp-2 leading-relaxed">
                      {zone.description}
                    </p>
                  </div>

                  <div className="mt-3 pt-2.5 border-t border-white/5 flex items-center justify-between text-xs">
                    <span className="text-white/60 font-mono text-[11px]">
                      {zone.activeHazardsCount} Active Hazard{zone.activeHazardsCount !== 1 ? 's' : ''}
                    </span>
                    <span className="text-[#3B82F6] font-medium flex items-center gap-0.5 text-[11px]">
                      Inspect Zone &rarr;
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bento Tile 4: Proactive Trend Analysis Graph (7 cols) */}
        <div className="col-span-12 lg:col-span-7 bg-[#121417] rounded-xl border border-white/10 p-5 shadow-2xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
            <div>
              <div className="text-[10px] font-mono text-[#3B82F6] uppercase font-bold tracking-widest">
                PROACTIVE SAFETY TELEMETRY
              </div>
              <h3 className="text-base font-bold text-white mt-0.5">
                Leading Indicators vs. Zero Incidents (Rolling 6-Month)
              </h3>
            </div>
            <div className="flex items-center gap-3 text-xs">
              <span className="flex items-center gap-1 text-[#22C55E]">
                <span className="w-2 h-2 rounded-full bg-[#22C55E]" /> BBS Audits
              </span>
              <span className="flex items-center gap-1 text-[#3B82F6]">
                <span className="w-2 h-2 rounded-full bg-[#3B82F6]" /> Near Miss
              </span>
              <span className="flex items-center gap-1 text-[#F97316]">
                <span className="w-2 h-2 rounded-full bg-[#F97316]" /> Hazards
              </span>
            </div>
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData}>
                <XAxis dataKey="month" stroke="#52525b" fontSize={11} />
                <YAxis stroke="#52525b" fontSize={11} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#121417',
                    borderColor: 'rgba(255,255,255,0.1)',
                    borderRadius: '8px',
                    color: '#E0E0E0',
                    fontSize: '12px',
                  }}
                />
                <Line type="monotone" dataKey="observations" stroke="#22C55E" strokeWidth={2.5} name="BBS Observations" />
                <Line type="monotone" dataKey="nearMisses" stroke="#3B82F6" strokeWidth={2} name="Near Misses" />
                <Line type="monotone" dataKey="openHazards" stroke="#F97316" strokeWidth={2} name="Open Hazards" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Bento Tile 5: Risk Matrix (HIRA 5x5 Grid) (5 cols) */}
        <div
          onClick={() => onSelectTab('risk_assessment')}
          className="col-span-12 lg:col-span-5 bg-[#121417] rounded-xl border border-white/10 p-5 shadow-2xl cursor-pointer hover:border-white/20 transition-all group"
        >
          <div className="flex items-center justify-between mb-3">
            <div>
              <div className="text-[10px] font-mono text-[#F97316] uppercase font-bold tracking-widest">
                PLANT RISK PROFILE
              </div>
              <h3 className="text-sm font-bold text-white mt-0.5">
                HIRA Dynamic Risk Matrix (5x5)
              </h3>
            </div>
            <span className="text-[10px] font-mono text-[#F97316] group-hover:underline">Detailed HIRA &rarr;</span>
          </div>

          {/* 5x5 HIRA Mini Grid */}
          <div className="grid grid-cols-5 gap-1.5 h-36">
            <div className="bg-[#22C55E]/20 border border-[#22C55E]/30 rounded"></div>
            <div className="bg-[#22C55E]/20 border border-[#22C55E]/30 rounded"></div>
            <div className="bg-yellow-500/20 border border-yellow-500/30 rounded"></div>
            <div className="bg-[#F97316]/20 border border-[#F97316]/30 rounded"></div>
            <div className="bg-[#EF4444]/20 border border-[#EF4444]/30 rounded"></div>

            <div className="bg-[#22C55E]/20 border border-[#22C55E]/30 rounded"></div>
            <div className="bg-yellow-500/20 border border-yellow-500/30 rounded"></div>
            <div className="bg-yellow-500/20 border border-yellow-500/30 rounded"></div>
            <div className="bg-[#F97316]/20 border border-[#F97316]/30 rounded"></div>
            <div className="bg-[#EF4444]/60 border border-[#EF4444] flex items-center justify-center text-xs font-bold text-white animate-pulse">!</div>

            <div className="bg-[#22C55E]/20 border border-[#22C55E]/30 rounded"></div>
            <div className="bg-[#22C55E]/20 border border-[#22C55E]/30 rounded"></div>
            <div className="bg-yellow-500/20 border border-yellow-500/30 rounded"></div>
            <div className="bg-yellow-500/20 border border-yellow-500/30 rounded"></div>
            <div className="bg-[#F97316]/20 border border-[#F97316]/30 rounded"></div>

            <div className="bg-[#22C55E]/20 border border-[#22C55E]/30 rounded"></div>
            <div className="bg-[#22C55E]/20 border border-[#22C55E]/30 rounded"></div>
            <div className="bg-[#22C55E]/20 border border-[#22C55E]/30 rounded"></div>
            <div className="bg-yellow-500/20 border border-yellow-500/30 rounded"></div>
            <div className="bg-yellow-500/20 border border-yellow-500/30 rounded"></div>

            <div className="bg-[#22C55E]/20 border border-[#22C55E]/30 rounded"></div>
            <div className="bg-[#22C55E]/20 border border-[#22C55E]/30 rounded"></div>
            <div className="bg-[#22C55E]/20 border border-[#22C55E]/30 rounded"></div>
            <div className="bg-[#22C55E]/20 border border-[#22C55E]/30 rounded"></div>
            <div className="bg-[#22C55E]/20 border border-[#22C55E]/30 rounded"></div>
          </div>

          <div className="flex justify-between mt-3 text-[9px] text-white/40 font-bold uppercase tracking-wider font-mono">
            <span>Likelihood (Low &rarr; High)</span>
            <span>Severity (Negligible &rarr; Catastrophic)</span>
          </div>
        </div>

        {/* Bento Tile 6: Recent TCPL Hazards & Immediate Actions Queue (8 cols) */}
        <div className="col-span-12 lg:col-span-8 bg-[#121417] rounded-xl border border-white/10 p-5 flex flex-col shadow-2xl">
          <div className="flex justify-between items-center mb-4">
            <div>
              <div className="text-[10px] font-mono text-[#F97316] uppercase font-bold tracking-widest">
                ACTIVE TRIAGE & CAPA PIPELINE
              </div>
              <h3 className="text-base font-bold text-white mt-0.5">
                Recent Plant Hazard Reports & Remediation
              </h3>
            </div>
            <button
              onClick={() => onSelectTab('hazards')}
              className="text-[11px] text-[#F97316] font-mono cursor-pointer hover:underline font-bold"
            >
              View All {hazards.length} Items &rarr;
            </button>
          </div>

          <div className="flex-1 space-y-2 overflow-x-auto">
            <div className="grid grid-cols-12 text-[10px] uppercase font-bold text-white/40 pb-2 border-b border-white/10 px-2 min-w-[500px]">
              <span className="col-span-2 font-mono">Ref ID</span>
              <span className="col-span-5">Plant Location & Title</span>
              <span className="col-span-2">Risk Level</span>
              <span className="col-span-3 text-right">Workflow Status</span>
            </div>

            {recentHazards.map((hazard) => (
              <div
                key={hazard.id}
                onClick={() => onSelectTab('hazards')}
                className="grid grid-cols-12 text-[11px] py-2.5 px-2 items-center bg-white/2 rounded-lg hover:bg-white/5 transition-colors cursor-pointer border border-transparent hover:border-white/10 min-w-[500px]"
              >
                <span className="col-span-2 font-mono text-[#F97316] font-bold">{hazard.id}</span>
                <div className="col-span-5 pr-2">
                  <div className="text-white font-medium truncate">{hazard.title}</div>
                  <div className="text-[10px] text-white/40 truncate">{hazard.location}</div>
                </div>
                <span className="col-span-2">
                  <span
                    className={`font-bold uppercase text-[9px] px-2 py-0.5 rounded-full inline-block ${
                      hazard.riskLevel === 'CRITICAL'
                        ? 'text-[#EF4444] bg-red-500/15 border border-[#EF4444]/30'
                        : hazard.riskLevel === 'HIGH'
                        ? 'text-[#F97316] bg-orange-500/15 border border-[#F97316]/30'
                        : 'text-yellow-400 bg-yellow-500/15 border border-yellow-500/30'
                    }`}
                  >
                    {hazard.riskLevel}
                  </span>
                </span>
                <span className="col-span-3 text-right text-white/70 text-[10px] font-mono">
                  {hazard.status.replace('_', ' ')}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Bento Tile 7: Safety Kaizen of the Month & Shift Focus (4 cols) */}
        <div className="col-span-12 lg:col-span-4 bg-[#121417] rounded-xl border border-white/10 p-5 flex flex-col justify-between shadow-2xl">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-mono text-[#22C55E] uppercase font-bold tracking-wider flex items-center gap-1.5">
                <Award className="w-4 h-4 text-[#22C55E]" />
                <span>Safety Kaizen Winner</span>
              </span>
              <span className="text-[9px] px-1.5 py-0.2 rounded bg-[#22C55E]/15 text-[#22C55E] border border-[#22C55E]/30 font-mono font-bold">
                AUGUST 2026
              </span>
            </div>

            <h4 className="text-sm font-bold text-white">
              Laser Floor Exclusion Zone for Overhead Cranes
            </h4>
            <p className="text-xs text-white/70 mt-1.5 leading-relaxed">
              Proposed by Rajesh Kumar Sharma (TCPL-7482, Plant 1): Projected red perimeter light beneath 5-ton engine hoist eliminated pedestrian blind spots.
            </p>

            <div className="mt-4 p-2.5 rounded-lg bg-white/5 border border-white/10 space-y-1">
              <div className="text-[10px] uppercase font-mono text-white/40 font-bold">
                Daily HSE Shift Focus:
              </div>
              <div className="text-xs text-white/90 font-medium">
                Mandatory PIV / AGV speed limit check (8 km/h) & horn check at Gate 4 crossing.
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs">
            <button
              onClick={() => onSelectTab('suggestions')}
              className="text-[#F97316] hover:underline font-semibold flex items-center gap-1"
            >
              Submit Safety Kaizen &rarr;
            </button>
            <span className="text-white/40 font-mono text-[10px]">TCPL Innovation</span>
          </div>
        </div>
      </div>
    </div>
  );
};
