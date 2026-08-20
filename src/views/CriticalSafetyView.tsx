import React, { useState } from 'react';
import { CriticalControlStandard } from '../types';
import { CRITICAL_CONTROLS } from '../mockData';
import {
  Zap,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  Lock,
  Flame,
  Truck,
  Layers,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';

export const CriticalSafetyView: React.FC = () => {
  const [controls] = useState<CriticalControlStandard[]>(CRITICAL_CONTROLS);
  const [expandedId, setExpandedId] = useState<string | null>('CC-01');

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/80 border border-slate-800 p-4 rounded-2xl">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">
              12 LIFE-SAVING CRITICAL CONTROLS
            </span>
            <span className="text-[10px] px-2 py-0.2 rounded bg-slate-800 text-slate-400 font-mono border border-slate-700">
              NON-NEGOTIABLE STANDARDS
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight mt-1">
            Universal Industrial Critical Safety Controls
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            12 essential engineered safeguards and barrier protocols designed to prevent catastrophic and high-severity harm.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-slate-800/80 px-3.5 py-2 rounded-xl border border-slate-700 text-xs font-mono text-amber-400 font-bold shrink-0">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>100% Barrier Verification Mandatory</span>
        </div>
      </div>

      {/* Grid of 12 Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {controls.map((ctrl) => {
          const isExpanded = expandedId === ctrl.id;
          return (
            <div
              key={ctrl.id}
              className={`rounded-2xl border transition-all ${
                isExpanded
                  ? 'bg-slate-900 border-amber-500/50 shadow-xl shadow-amber-950/20'
                  : 'bg-slate-900/70 border-slate-800 hover:border-slate-700'
              }`}
            >
              <div
                onClick={() => setExpandedId(isExpanded ? null : ctrl.id)}
                className="p-4 cursor-pointer flex items-start justify-between gap-3 select-none"
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400 font-bold shrink-0 text-xs font-mono">
                    {ctrl.id}
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-white">{ctrl.title}</h3>
                    <p className="text-xs text-slate-400 mt-0.5">{ctrl.objective}</p>
                  </div>
                </div>

                <button className="text-slate-400 hover:text-white p-1">
                  {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
              </div>

              {isExpanded && (
                <div className="px-4 pb-4 pt-2 border-t border-slate-800 space-y-3 text-xs">
                  {/* Mandatory Requirements */}
                  <div>
                    <div className="text-[10px] font-mono text-amber-400 font-bold uppercase mb-1.5 flex items-center gap-1.5">
                      <Zap className="w-3.5 h-3.5" />
                      <span>MANDATORY ENGINEERED & PROCEDURAL SAFEGUARDS</span>
                    </div>
                    <ul className="space-y-1.5">
                      {ctrl.mandatoryRequirements.map((req, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-slate-200">
                          <span className="text-emerald-400 font-bold shrink-0">✓</span>
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Verification Protocol */}
                  <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/60">
                    <div className="text-[10px] font-mono text-cyan-400 font-bold uppercase mb-0.5">
                      FIELD VERIFICATION PROTOCOL
                    </div>
                    <p className="text-slate-300 leading-relaxed text-[11px]">{ctrl.verificationProtocol}</p>
                  </div>

                  <div className="flex items-center justify-between text-[10px] font-mono text-slate-500 pt-1">
                    <span>Reference Standard: ISO 45001 / OSHA 1910</span>
                    <span className="text-amber-400">Shift Checkpoint Active</span>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
