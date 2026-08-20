import React from 'react';
import { useSafetyData } from '../context/SafetyDataContext';
import { ShieldCheck, Activity, TrendingUp, CheckCircle, Flame } from 'lucide-react';
import { motion } from 'motion/react';

export const SafetyPulse: React.FC<{ compact?: boolean; onSelectTab?: (tab: string) => void }> = ({
  compact = false,
  onSelectTab,
}) => {
  const { kpiMetrics } = useSafetyData();

  const isHighRiskAlert = kpiMetrics.highRiskHazards > 3 || kpiMetrics.stopWorkActive > 0;
  const pulseColor = isHighRiskAlert ? 'text-[#F97316]' : 'text-[#22C55E]';
  const pulseBg = isHighRiskAlert ? 'bg-[#F97316]/10 border-[#F97316]/30' : 'bg-[#22C55E]/10 border-[#22C55E]/30';
  const pulseRing = isHighRiskAlert ? 'ring-[#F97316]/30' : 'ring-[#22C55E]/30';

  if (compact) {
    return (
      <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full border ${pulseBg} text-xs font-medium`}>
        <span className="relative flex h-2 w-2">
          <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${isHighRiskAlert ? 'bg-[#F97316]' : 'bg-[#22C55E]'}`}></span>
          <span className={`relative inline-flex rounded-full h-2 w-2 ${isHighRiskAlert ? 'bg-[#F97316]' : 'bg-[#22C55E]'}`}></span>
        </span>
        <span className="text-white/40 font-mono text-[10px] uppercase">Safety Pulse:</span>
        <span className={`font-bold text-[11px] ${pulseColor}`}>
          {isHighRiskAlert ? 'ACTIVE INTERVENTIONS' : 'PROACTIVE SAFETY'}
        </span>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-xl bg-[#121417] border border-white/5 p-5 shadow-2xl">
      {/* Background ambient grid */}
      <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

      <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-6">
        {/* Left Status & Heartbeat */}
        <div className="flex items-center gap-4">
          <div className="relative">
            <motion.div
              animate={{
                scale: [1, 1.05, 1],
                opacity: [0.85, 1, 0.85],
              }}
              transition={{
                duration: 2.2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className={`w-14 h-14 rounded-xl flex items-center justify-center border shadow-xl ${pulseBg} ${pulseRing} ring-2`}
            >
              <ShieldCheck className={`w-7 h-7 ${pulseColor}`} />
            </motion.div>
            <span className="absolute -bottom-0.5 -right-0.5 flex h-3.5 w-3.5">
              <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${isHighRiskAlert ? 'bg-[#F97316]' : 'bg-[#22C55E]'}`}></span>
              <span className={`relative inline-flex rounded-full h-3.5 w-3.5 ${isHighRiskAlert ? 'bg-[#F97316]' : 'bg-[#22C55E]'} border-2 border-[#121417]`}></span>
            </span>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] uppercase tracking-widest text-white/40 font-bold font-mono">
                Live Environment Telemetry
              </span>
              <span className="text-[9px] px-1.5 py-0.2 rounded bg-white/5 text-white/40 border border-white/10 font-mono">
                REAL-TIME
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-light text-white tracking-tight mt-0.5 flex items-center gap-2">
              <span>Proactive Safety</span>
              <span className={`font-bold ${pulseColor}`}>
                {isHighRiskAlert ? 'Elevated Monitoring' : 'Normal'}
              </span>
            </h2>
            <p className="text-xs text-white/50 mt-0.5 max-w-xl italic">
              “See the Risk. Stop the Risk. Fix the Risk.”
            </p>
          </div>
        </div>

        {/* Right Metric Highlights */}
        <div className="flex flex-wrap items-center justify-center lg:justify-end gap-2.5 w-full lg:w-auto">
          <div
            onClick={() => onSelectTab && onSelectTab('observations')}
            className="bg-white/5 hover:bg-white/10 border border-white/10 px-3.5 py-2 rounded-lg text-center min-w-[95px] cursor-pointer transition-colors"
          >
            <div className="text-[10px] text-white/40 uppercase font-bold tracking-wider flex items-center justify-center gap-1">
              <Activity className="w-3 h-3 text-[#3B82F6]" /> Safe BBS
            </div>
            <div className="text-lg font-mono font-bold text-white mt-0.5">{kpiMetrics.safeBehaviorRate}%</div>
          </div>

          <div
            onClick={() => onSelectTab && onSelectTab('hazards')}
            className="bg-white/5 hover:bg-white/10 border border-white/10 px-3.5 py-2 rounded-lg text-center min-w-[95px] cursor-pointer transition-colors"
          >
            <div className="text-[10px] text-white/40 uppercase font-bold tracking-wider flex items-center justify-center gap-1">
              <Flame className="w-3 h-3 text-[#EF4444]" /> High Risk
            </div>
            <div className="text-lg font-mono font-bold text-[#EF4444] mt-0.5">
              {kpiMetrics.highRiskHazards}
            </div>
          </div>

          <div
            onClick={() => onSelectTab && onSelectTab('observations')}
            className="bg-white/5 hover:bg-white/10 border border-white/10 px-3.5 py-2 rounded-lg text-center min-w-[95px] cursor-pointer transition-colors"
          >
            <div className="text-[10px] text-white/40 uppercase font-bold tracking-wider flex items-center justify-center gap-1">
              <CheckCircle className="w-3 h-3 text-[#22C55E]" /> BBS Audits
            </div>
            <div className="text-lg font-mono font-bold text-[#22C55E] mt-0.5">{kpiMetrics.safetyObservations}</div>
          </div>

          <div
            onClick={() => onSelectTab && onSelectTab('near_miss')}
            className="bg-white/5 hover:bg-white/10 border border-white/10 px-3.5 py-2 rounded-lg text-center min-w-[95px] cursor-pointer transition-colors"
          >
            <div className="text-[10px] text-white/40 uppercase font-bold tracking-wider flex items-center justify-center gap-1">
              <TrendingUp className="w-3 h-3 text-[#3B82F6]" /> Near Miss
            </div>
            <div className="text-lg font-mono font-bold text-[#3B82F6] mt-0.5">{kpiMetrics.nearMisses}</div>
          </div>
        </div>
      </div>
    </div>
  );
};
