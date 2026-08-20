import React, { useState } from 'react';
import { useSafetyData } from '../context/SafetyDataContext';
import { useAuth } from '../context/AuthContext';
import {
  Sparkles,
  TrendingUp,
  AlertTriangle,
  ShieldCheck,
  Zap,
  Activity,
  CheckCircle2,
  Clock,
  Building2,
  Layers,
  ArrowUpRight,
  ArrowDownRight,
  Flame,
  Droplets,
  Wind,
  Gauge,
  HelpCircle,
  Lightbulb,
  ChevronRight,
  Eye,
  RefreshCw,
  Cpu,
  Users,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  LineChart,
  Line,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from 'recharts';

interface InsightsViewProps {
  onSelectTab?: (tab: string) => void;
  onOpenReportHazard?: () => void;
}

export const InsightsView: React.FC<InsightsViewProps> = ({ onSelectTab, onOpenReportHazard }) => {
  const { kpiMetrics, hazards, nearMisses, correctiveActions, factoryZones } = useSafetyData();
  const { currentUser } = useAuth();
  const [selectedShift, setSelectedShift] = useState<'A' | 'B' | 'C' | 'GEN'>('A');
  const [activeInsightTab, setActiveInsightTab] = useState<'overview' | 'predictions' | 'benchmarks' | 'actions'>('overview');
  const [simulatedJob, setSimulatedJob] = useState<string>('cnc_machining');
  const [isGenerating, setIsGenerating] = useState<boolean>(false);

  // Line-wise Safety Intelligence data
  const lineBenchmarks = [
    {
      line: 'Plant 1: B-Series Engine Line',
      score: 98,
      bbsRate: 99.2,
      openHazards: 2,
      safeHours: '1,420,000',
      riskTier: 'LOW',
      highlights: '100% compliance on Cummins LiveSafe torque tool checks.',
    },
    {
      line: 'Plant 1: Cylinder Block Machining (CBM)',
      score: 91,
      bbsRate: 94.5,
      openHazards: 4,
      safeHours: '980,000',
      riskTier: 'ELEVATED',
      highlights: 'Wet coolant mist extraction filter cleaned; monitoring slip prevention.',
    },
    {
      line: 'Plant 2: Heavy Duty (L9 / ISLe)',
      score: 96,
      bbsRate: 97.8,
      openHazards: 1,
      safeHours: '1,120,000',
      riskTier: 'LOW',
      highlights: 'Zero near-misses recorded in heavy engine lift transit.',
    },
    {
      line: 'Plant 2: Hydrogen H2-ICE Lab',
      score: 99,
      bbsRate: 100.0,
      openHazards: 0,
      safeHours: '310,000',
      riskTier: 'OPTIMAL',
      highlights: 'Optical flame & hydrogen gas telemetry all calibrated.',
    },
    {
      line: 'Logistics & Gate 4 AGV Hub',
      score: 89,
      bbsRate: 92.1,
      openHazards: 3,
      safeHours: '740,000',
      riskTier: 'ELEVATED',
      highlights: 'Speed restriction audit active during shift changeovers.',
    },
    {
      line: 'Plant Utilities & 33kV Switchyard',
      score: 95,
      bbsRate: 96.4,
      openHazards: 1,
      safeHours: '650,000',
      riskTier: 'LOW',
      highlights: 'LOTO Arc-Flash PPE compliance verified on 11kV bus couplers.',
    },
  ];

  // Radar compliance comparison
  const radarData = [
    { subject: 'Machine Guarding', current: 98, target: 100 },
    { subject: 'LOTO Isolation', current: 100, target: 100 },
    { subject: 'Working at Heights', current: 95, target: 100 },
    { subject: 'PIV / Forklift', current: 92, target: 100 },
    { subject: 'Chemical / SDS', current: 97, target: 100 },
    { subject: 'BBS Behavioral', current: 96, target: 100 },
  ];

  // Job Risk Simulator Data
  const jobSimulationMap: Record<
    string,
    {
      title: string;
      line: string;
      riskScore: number;
      primaryHazards: string[];
      mandatoryControls: string[];
      aiRecommendation: string;
    }
  > = {
    cnc_machining: {
      title: 'Makino CNC Cylinder Block Machining & Tool Change',
      line: 'Plant 1 - CBM Line',
      riskScore: 68,
      primaryHazards: ['High-pressure coolant splash', 'Spindle pinch point', 'Sharp metal swarf contact'],
      mandatoryControls: [
        'Interlock bypass strictly prohibited',
        'Cut-resistant Level 5 nitrile gloves during chip cleanout',
        'Check automatic door safety latch before cycle start',
      ],
      aiRecommendation:
        'Verify tool holder torque clamp status on Makino CNC #4; swarf accumulation sensor indicates basket is 80% full.',
    },
    heavy_lift: {
      title: '5-Ton ISB Engine Block Overhead Hoist Transfer',
      line: 'Plant 1 - Assembly Station 12',
      riskScore: 74,
      primaryHazards: ['Suspended load path', 'Sling wear / fraying', 'Rigging slip point'],
      mandatoryControls: [
        'Engage laser red exclusion line beneath hoist',
        'Visual daily inspection of polyurethane sling grommets',
        'Zero personnel in swing arc',
      ],
      aiRecommendation:
        'Ensure floor marshaling horn is sounded prior to hoist lowering onto the test carriage.',
    },
    electrical_33kv: {
      title: '33kV Substation Transformer Inspection',
      line: 'Plant Utilities',
      riskScore: 88,
      primaryHazards: ['Arc flash risk', 'Stored capacitive energy', 'High-humidity insulation breakdown'],
      mandatoryControls: [
        'Category 4 Arc Flash Suit (40 cal/cm²)',
        'Calibrated voltage detector test prior to touch',
        'Double-padlock LOTO on feeder breaker #3',
      ],
      aiRecommendation:
        'Humidity sensor reads 84% in Jamshedpur today; inspect SF6 gas pressure gauge before racking out breaker.',
    },
    hot_dyno_test: {
      title: 'Engine Dyno Cell 6 Hot Endurance Run',
      line: 'Testing Bay',
      riskScore: 62,
      primaryHazards: ['High-pressure fuel spray (2000 bar common rail)', 'Exhaust thermal burns', 'Acoustic noise >95dB'],
      mandatoryControls: [
        'Interlocked acoustic cell door with emergency shutdown',
        'Double-braided high-pressure fuel line check',
        'Class 5 hearing protection',
      ],
      aiRecommendation:
        'Verify auto-halon/CO2 fire suppression interlock is armed on Dyno Cell 6 before starting fuel flow.',
    },
  };

  const currentJob = jobSimulationMap[simulatedJob] || jobSimulationMap.cnc_machining;

  const handleRefreshInsights = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
    }, 600);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200 select-none pb-12">
      {/* Header & Shift Status */}
      <div className="bg-[#121417] border border-white/10 rounded-2xl p-4 sm:p-6 shadow-2xl flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-start sm:items-center gap-3.5">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#F97316] to-[#EF4444] p-0.5 flex items-center justify-center shrink-0 shadow-lg shadow-[#F97316]/20">
            <div className="w-full h-full bg-[#121417] rounded-[10px] flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-[#F97316] animate-pulse" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-lg sm:text-xl font-black text-white tracking-tight uppercase">
                TCPL Safety Intelligence & AI Insights
              </h1>
              <span className="bg-[#22C55E]/15 text-[#22C55E] text-[10px] font-mono font-bold px-2 py-0.5 rounded border border-[#22C55E]/30">
                LIVE STREAMING
              </span>
            </div>
            <p className="text-xs text-white/60 font-mono mt-0.5">
              Predictive risk analytics, leading behavior telemetry & real-time shift intelligence &bull; Jamshedpur Works
            </p>
          </div>
        </div>

        {/* Shift selector & Refresh */}
        <div className="flex items-center gap-2 self-start lg:self-center flex-wrap">
          <div className="flex items-center bg-black/40 p-1 rounded-lg border border-white/5 text-xs font-mono">
            {[
              { id: 'A', label: 'Shift A (06:00-14:30)' },
              { id: 'B', label: 'Shift B (14:30-23:00)' },
              { id: 'C', label: 'Shift C (23:00-06:00)' },
              { id: 'GEN', label: 'General' },
            ].map((s) => (
              <button
                key={s.id}
                onClick={() => setSelectedShift(s.id as any)}
                className={`px-2.5 py-1 rounded-md transition-all cursor-pointer text-[11px] ${
                  selectedShift === s.id
                    ? 'bg-[#F97316] text-black font-bold shadow-md shadow-[#F97316]/20'
                    : 'text-white/50 hover:text-white hover:bg-white/5'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>

          <button
            onClick={handleRefreshInsights}
            disabled={isGenerating}
            className="p-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white/70 hover:text-white transition-all cursor-pointer"
            title="Refresh AI Insights"
          >
            <RefreshCw className={`w-4 h-4 ${isGenerating ? 'animate-spin text-[#F97316]' : ''}`} />
          </button>
        </div>
      </div>

      {/* Navigation tabs within Insights */}
      <div className="flex items-center gap-1.5 border-b border-white/10 pb-2 overflow-x-auto text-xs font-mono">
        {[
          { id: 'overview', label: 'Live Shift Briefing & Radar', icon: Gauge },
          { id: 'predictions', label: 'Predictive Risk & Weather', icon: Activity },
          { id: 'benchmarks', label: 'Plant 1 & 2 Benchmarks', icon: Layers },
          { id: 'actions', label: 'Interactive Risk Simulator', icon: Zap },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeInsightTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveInsightTab(tab.id as any)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl transition-all cursor-pointer whitespace-nowrap ${
                isActive
                  ? 'bg-[#F97316]/20 text-[#F97316] border border-[#F97316]/40 font-bold shadow-md shadow-[#F97316]/10'
                  : 'text-white/60 hover:text-white hover:bg-white/5 border border-transparent'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: OVERVIEW & RADAR */}
      {activeInsightTab === 'overview' && (
        <div className="space-y-6">
          {/* Top 3 Live AI Shift Intelligence Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Card 1: Shift Handover Intelligence */}
            <div className="bg-[#121417] rounded-xl border border-[#22C55E]/30 p-5 relative overflow-hidden shadow-xl flex flex-col justify-between">
              <div className="absolute top-0 right-0 p-3 text-[#22C55E] opacity-20">
                <ShieldCheck className="w-16 h-16 -mr-4 -mt-4" />
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-mono text-[#22C55E] font-bold uppercase tracking-widest flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> Shift Safety Index
                  </span>
                  <span className="text-[10px] font-mono text-white/50">Shift {selectedShift}</span>
                </div>
                <div className="text-3xl font-black font-mono text-white">99.4%</div>
                <p className="text-xs text-white/70 mt-1 leading-relaxed">
                  All 18 CNC safety interlocks & 12 crane limit switches confirmed operational. 0 unresolved high-risk hazards.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-[11px] text-white/50 font-mono">
                <span>Active Permits: 4 PTW</span>
                <span className="text-[#22C55E] font-bold">100% LOTO Verified</span>
              </div>
            </div>

            {/* Card 2: Peak Hour Risk Alert */}
            <div className="bg-[#121417] rounded-xl border border-[#F97316]/30 p-5 relative overflow-hidden shadow-xl flex flex-col justify-between">
              <div className="absolute top-0 right-0 p-3 text-[#F97316] opacity-20">
                <AlertTriangle className="w-16 h-16 -mr-4 -mt-4" />
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-mono text-[#F97316] font-bold uppercase tracking-widest flex items-center gap-1">
                    <Clock className="w-3 h-3" /> High-Traffic Forecast
                  </span>
                  <span className="text-[10px] font-mono text-[#F97316] font-bold">11:00 - 13:00</span>
                </div>
                <div className="text-2xl font-black font-mono text-white">Gate 4 Logistics Bay</div>
                <p className="text-xs text-white/70 mt-1 leading-relaxed">
                  Heavy AGV component replenishment coinciding with shift break. Pedestrian walkways must remain strictly clear.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-[11px] text-white/50 font-mono">
                <span>AGV Speed Cap: 8 km/h</span>
                <span className="text-[#F97316] font-bold">Horn Mandatory</span>
              </div>
            </div>

            {/* Card 3: Proactive Find It Fix It Velocity */}
            <div className="bg-[#121417] rounded-xl border border-[#3B82F6]/30 p-5 relative overflow-hidden shadow-xl flex flex-col justify-between">
              <div className="absolute top-0 right-0 p-3 text-[#3B82F6] opacity-20">
                <TrendingUp className="w-16 h-16 -mr-4 -mt-4" />
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-mono text-[#3B82F6] font-bold uppercase tracking-widest flex items-center gap-1">
                    <Eye className="w-3 h-3" /> Find It, Fix It Velocity
                  </span>
                  <span className="text-[10px] font-mono text-[#3B82F6] font-bold">+18% MoM</span>
                </div>
                <div className="text-3xl font-black font-mono text-white">3.4 hrs</div>
                <p className="text-xs text-white/70 mt-1 leading-relaxed">
                  Average time from hazard report to corrective action containment on shop floor. 94% closed on same shift.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-[11px] text-white/50 font-mono">
                <span>Target: &lt; 4.0 hrs</span>
                <span className="text-[#22C55E] font-bold">Exceeding Goal</span>
              </div>
            </div>
          </div>

          {/* Centerpiece: AI Briefing & Radar Compliance */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* AI Shift Briefing Panel */}
            <div className="lg:col-span-7 bg-[#121417] rounded-xl border border-white/10 p-5 shadow-2xl space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#F97316]" />
                  <h3 className="text-sm font-bold text-white uppercase tracking-tight">
                    Tata Cummins AI HSE Shift Briefing (Shift {selectedShift})
                  </h3>
                </div>
                <span className="text-[10px] font-mono text-white/40">Grounded in TCPL SOPs</span>
              </div>

              {/* Key Bullet Briefings */}
              <div className="space-y-3">
                <div className="p-3 rounded-lg bg-white/5 border border-white/5 flex items-start gap-3">
                  <div className="w-6 h-6 rounded-md bg-[#EF4444]/20 border border-[#EF4444]/40 flex items-center justify-center text-[#EF4444] text-xs font-bold shrink-0 mt-0.5">
                    1
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white">
                      Cylinder Block Machining Coolant Catchment Watch
                    </div>
                    <div className="text-xs text-white/70 mt-0.5 leading-relaxed">
                      Makino CNC Cell 3 reported micro-coolant drip on south gangway. Absorbent pads deployed; maintain 100% slip-resistant safety boots.
                    </div>
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-white/5 border border-white/5 flex items-start gap-3">
                  <div className="w-6 h-6 rounded-md bg-[#F97316]/20 border border-[#F97316]/40 flex items-center justify-center text-[#F97316] text-xs font-bold shrink-0 mt-0.5">
                    2
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white">
                      Overhead Hoist Laser Exclusion Zone Adherence
                    </div>
                    <div className="text-xs text-white/70 mt-0.5 leading-relaxed">
                      Assembly Line 1 hoist operators must ensure the newly installed perimeter laser line is active during ISB 6.7L engine block repositioning.
                    </div>
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-white/5 border border-white/5 flex items-start gap-3">
                  <div className="w-6 h-6 rounded-md bg-[#22C55E]/20 border border-[#22C55E]/40 flex items-center justify-center text-[#22C55E] text-xs font-bold shrink-0 mt-0.5">
                    3
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white">
                      Cummins LiveSafe 12 Verification Milestone
                    </div>
                    <div className="text-xs text-white/70 mt-0.5 leading-relaxed">
                      Plant 2 Heavy Duty Assembly achieved 60 continuous days of 100% pre-shift interlock audits. Keep up the high standard!
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  onClick={onOpenReportHazard}
                  className="px-4 py-2 rounded-lg bg-[#F97316] hover:bg-[#EA580C] text-black font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer flex items-center gap-1.5"
                >
                  <AlertTriangle className="w-3.5 h-3.5 text-black stroke-[2.5]" />
                  <span>Report Observed Risk</span>
                </button>
                {onSelectTab && (
                  <button
                    onClick={() => onSelectTab('checklists')}
                    className="px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white font-semibold text-xs transition-colors cursor-pointer"
                  >
                    Start Pre-Shift Checklist &rarr;
                  </button>
                )}
              </div>
            </div>

            {/* LiveSafe 12 Radar Chart */}
            <div className="lg:col-span-5 bg-[#121417] rounded-xl border border-white/10 p-5 shadow-2xl flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-sm font-bold text-white uppercase tracking-tight flex items-center gap-2">
                    <Zap className="w-4 h-4 text-[#F97316]" />
                    <span>LiveSafe 12 Audit Radar</span>
                  </h3>
                  <span className="text-[10px] font-mono text-[#22C55E] font-bold">AVG 96.3%</span>
                </div>
                <p className="text-xs text-white/50 font-mono mb-2">
                  Target vs Actual compliance across TCPL high-risk critical controls.
                </p>
              </div>

              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="75%" data={radarData}>
                    <PolarGrid stroke="#333" />
                    <PolarAngleAxis dataKey="subject" stroke="#888" fontSize={10} />
                    <PolarRadiusAxis angle={30} domain={[80, 100]} stroke="#444" fontSize={9} />
                    <Radar
                      name="Current Score"
                      dataKey="current"
                      stroke="#F97316"
                      fill="#F97316"
                      fillOpacity={0.4}
                    />
                    <Radar
                      name="Target (100%)"
                      dataKey="target"
                      stroke="#22C55E"
                      fill="#22C55E"
                      fillOpacity={0.1}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#121417',
                        borderColor: 'rgba(255,255,255,0.1)',
                        borderRadius: '8px',
                        fontSize: '11px',
                        color: '#E0E0E0',
                      }}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>

              <div className="flex items-center justify-center gap-4 text-xs font-mono pt-2 border-t border-white/5">
                <span className="flex items-center gap-1.5 text-[#F97316]">
                  <span className="w-2.5 h-2.5 rounded-sm bg-[#F97316]" /> Current Performance
                </span>
                <span className="flex items-center gap-1.5 text-[#22C55E]">
                  <span className="w-2.5 h-2.5 rounded-sm bg-[#22C55E]" /> Zero Harm Standard
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: PREDICTIVE RISK & WEATHER */}
      {activeInsightTab === 'predictions' && (
        <div className="space-y-6">
          {/* Weather & Environmental Impact on Plant */}
          <div className="bg-[#121417] rounded-xl border border-white/10 p-5 shadow-2xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 border-b border-white/10 pb-3">
              <div>
                <div className="text-[10px] font-mono text-[#3B82F6] uppercase font-bold tracking-widest">
                  JAMSHEDPUR INDUSTRIAL CLIMATE TELEMETRY
                </div>
                <h3 className="text-base font-bold text-white mt-0.5">
                  Environmental Hazard Impact & Facility Precautions
                </h3>
              </div>
              <div className="flex items-center gap-2 text-xs font-mono text-white/60">
                <Building2 className="w-3.5 h-3.5 text-[#F97316]" />
                <span>Telco Works, Jamshedpur (Altitude: 159m)</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2">
                <div className="flex items-center justify-between text-xs text-white/50 font-mono">
                  <span className="flex items-center gap-1 text-[#3B82F6]">
                    <Droplets className="w-4 h-4" /> Humidity & Moisture
                  </span>
                  <span className="text-[#F97316] font-bold">84% ELEVATED</span>
                </div>
                <div className="text-xl font-bold text-white">Monsoon Moisture Alert</div>
                <p className="text-xs text-white/70 leading-relaxed">
                  High atmospheric humidity increases condensation risk in 33kV switchyard and air compressor receivers. Daily drain valve purging mandatory.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2">
                <div className="flex items-center justify-between text-xs text-white/50 font-mono">
                  <span className="flex items-center gap-1 text-orange-400">
                    <Flame className="w-4 h-4" /> Ambient Temperature
                  </span>
                  <span className="text-[#22C55E] font-bold">31°C NORMAL</span>
                </div>
                <div className="text-xl font-bold text-white">Dyno Bay Thermal Load</div>
                <p className="text-xs text-white/70 leading-relaxed">
                  Dyno hot cells 1-8 forced exhaust ventilation working at 100% capacity. Hydration stations fully stocked for shift technicians.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2">
                <div className="flex items-center justify-between text-xs text-white/50 font-mono">
                  <span className="flex items-center gap-1 text-[#22C55E]">
                    <Wind className="w-4 h-4" /> Shop Air Quality
                  </span>
                  <span className="text-[#22C55E] font-bold">AQI 42 GOOD</span>
                </div>
                <div className="text-xl font-bold text-white">Paint Kitchen VOC Filter</div>
                <p className="text-xs text-white/70 leading-relaxed">
                  Solvent exhaust filtration pressure differential within normal limits (0.35 bar). Zero VOC threshold exceedance recorded.
                </p>
              </div>
            </div>
          </div>

          {/* Predictive Micro-Risk Table */}
          <div className="bg-[#121417] rounded-xl border border-white/10 p-5 shadow-2xl">
            <div className="flex justify-between items-center mb-4">
              <div>
                <div className="text-[10px] font-mono text-[#F97316] uppercase font-bold tracking-widest">
                  AI PREDICTIVE ANOMALY DETECTION
                </div>
                <h3 className="text-base font-bold text-white mt-0.5">
                  Early Warning Signals & Preventive Interventions
                </h3>
              </div>
              <span className="text-[10px] font-mono text-white/40">Scanned 14,200 telemetry points</span>
            </div>

            <div className="space-y-3">
              {[
                {
                  area: 'Makino CNC #4 Spindle Guard',
                  risk: 'Door interlock microswitch actuation time delayed by 180ms.',
                  severity: 'MEDIUM',
                  action: 'Schedule 15-min electrical sensor cleaning during planned shift changeover.',
                },
                {
                  area: 'Gate 4 High-Bay Racking Aisle 3',
                  risk: 'Forklift proximity sensor triggered 4 near-approach warnings in 48 hours.',
                  severity: 'HIGH',
                  action: 'Reposition convex blind spot mirror and enforce one-way traffic routing.',
                },
                {
                  area: 'ISDe Cylinder Head Torque Bench',
                  risk: 'Torque reaction arm damper shows minor pneumatic seal seepage.',
                  severity: 'LOW',
                  action: 'Preventive seal replacement assigned to shift maintenance tech.',
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl bg-white/5 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-white">{item.area}</span>
                      <span
                        className={`text-[9px] px-2 py-0.2 rounded font-mono font-bold ${
                          item.severity === 'HIGH'
                            ? 'bg-[#EF4444]/20 text-[#EF4444] border border-[#EF4444]/30'
                            : item.severity === 'MEDIUM'
                            ? 'bg-[#F97316]/20 text-[#F97316] border border-[#F97316]/30'
                            : 'bg-[#3B82F6]/20 text-[#3B82F6] border border-[#3B82F6]/30'
                        }`}
                      >
                        {item.severity}
                      </span>
                    </div>
                    <div className="text-xs text-white/70">{item.risk}</div>
                  </div>
                  <div className="text-xs text-[#22C55E] bg-[#22C55E]/10 border border-[#22C55E]/20 px-3 py-1.5 rounded-lg shrink-0 max-w-xs font-medium">
                    &rarr; {item.action}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: PLANT 1 & 2 BENCHMARKS */}
      {activeInsightTab === 'benchmarks' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {lineBenchmarks.map((bench, idx) => (
              <div
                key={idx}
                className="bg-[#121417] rounded-xl border border-white/10 p-5 shadow-2xl flex flex-col justify-between space-y-4"
              >
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[10px] font-mono text-white/40 uppercase">ZONE #{idx + 1}</span>
                    <span
                      className={`text-[9px] px-2 py-0.2 rounded font-mono font-bold ${
                        bench.riskTier === 'OPTIMAL' || bench.riskTier === 'LOW'
                          ? 'bg-[#22C55E]/20 text-[#22C55E] border border-[#22C55E]/30'
                          : 'bg-[#F97316]/20 text-[#F97316] border border-[#F97316]/30'
                      }`}
                    >
                      {bench.riskTier} RISK
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-white">{bench.line}</h3>

                  <div className="grid grid-cols-2 gap-3 mt-3 p-3 rounded-lg bg-white/5 border border-white/5">
                    <div>
                      <div className="text-xs text-white/40 font-mono">Safety Score</div>
                      <div className="text-xl font-bold font-mono text-[#22C55E]">{bench.score}%</div>
                    </div>
                    <div>
                      <div className="text-xs text-white/40 font-mono">BBS Rate</div>
                      <div className="text-xl font-bold font-mono text-white">{bench.bbsRate}%</div>
                    </div>
                  </div>

                  <p className="text-xs text-white/60 mt-3 leading-relaxed">
                    {bench.highlights}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/5 flex items-center justify-between text-xs font-mono text-white/50">
                  <span>{bench.safeHours} Safe Hrs</span>
                  <span className="text-[#3B82F6] font-medium">{bench.openHazards} Open CAPA</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: INTERACTIVE RISK SIMULATOR */}
      {activeInsightTab === 'actions' && (
        <div className="bg-[#121417] rounded-xl border border-white/10 p-5 sm:p-6 shadow-2xl space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-4">
            <div>
              <div className="text-[10px] font-mono text-[#F97316] uppercase font-bold tracking-widest flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 text-[#F97316]" />
                <span>WHAT-IF RISK SIMULATOR</span>
              </div>
              <h3 className="text-base font-bold text-white mt-0.5">
                Simulate Job Hazards & Retrieve Mandatory Cummins LiveSafe 12 Controls
              </h3>
            </div>
            <span className="text-xs font-mono text-white/40">Shop Floor Safety AI</span>
          </div>

          {/* Job Selection Buttons */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {[
              { id: 'cnc_machining', label: 'CNC Block Machining', icon: Cpu },
              { id: 'heavy_lift', label: 'Overhead Hoist Lift', icon: Layers },
              { id: 'electrical_33kv', label: '33kV Substation', icon: Zap },
              { id: 'hot_dyno_test', label: 'Dyno Hot Test Cell', icon: Flame },
            ].map((j) => {
              const Icon = j.icon;
              const isSelected = simulatedJob === j.id;
              return (
                <button
                  key={j.id}
                  onClick={() => setSimulatedJob(j.id)}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between gap-2 ${
                    isSelected
                      ? 'bg-[#F97316]/20 border-[#F97316] text-white shadow-lg shadow-[#F97316]/10'
                      : 'bg-white/5 border-white/10 hover:bg-white/10 text-white/70'
                  }`}
                >
                  <Icon className={`w-5 h-5 ${isSelected ? 'text-[#F97316]' : 'text-white/40'}`} />
                  <span className="text-xs font-bold">{j.label}</span>
                </button>
              );
            })}
          </div>

          {/* Simulation Output Card */}
          <div className="p-5 rounded-xl bg-white/2 border border-white/10 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
              <div>
                <span className="text-[10px] font-mono text-white/40 uppercase">{currentJob.line}</span>
                <h4 className="text-base font-bold text-white">{currentJob.title}</h4>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono text-white/50">Simulated Risk:</span>
                <span className="text-base font-mono font-black text-[#F97316] bg-[#F97316]/15 border border-[#F97316]/30 px-2.5 py-0.5 rounded-md">
                  {currentJob.riskScore} / 100
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Primary Hazards */}
              <div className="space-y-2">
                <div className="text-xs font-mono uppercase font-bold text-[#EF4444] flex items-center gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>Identified Energy & Physical Hazards</span>
                </div>
                <div className="space-y-1.5">
                  {currentJob.primaryHazards.map((hazard, hIdx) => (
                    <div
                      key={hIdx}
                      className="p-2 rounded-lg bg-red-950/20 border border-red-500/20 text-xs text-red-200 flex items-center gap-2"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#EF4444]" />
                      <span>{hazard}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Mandatory Cummins Controls */}
              <div className="space-y-2">
                <div className="text-xs font-mono uppercase font-bold text-[#22C55E] flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Mandatory Cummins LiveSafe 12 Controls</span>
                </div>
                <div className="space-y-1.5">
                  {currentJob.mandatoryControls.map((control, cIdx) => (
                    <div
                      key={cIdx}
                      className="p-2 rounded-lg bg-green-950/20 border border-green-500/20 text-xs text-green-200 flex items-center gap-2"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#22C55E] shrink-0" />
                      <span>{control}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* AI Real-time Recommendation */}
            <div className="p-3.5 rounded-xl bg-[#F97316]/10 border border-[#F97316]/30 flex items-start gap-3">
              <Sparkles className="w-4 h-4 text-[#F97316] shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-bold text-[#F97316] uppercase font-mono">
                  TCPL AI Field Safety Advice
                </div>
                <div className="text-xs text-white/90 mt-0.5 leading-relaxed">
                  {currentJob.aiRecommendation}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
