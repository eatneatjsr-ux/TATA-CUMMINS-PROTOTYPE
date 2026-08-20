import React, { useState } from 'react';
import {
  BookOpen,
  TrendingUp,
  Shield,
  Layers,
  ChevronDown,
  ChevronUp,
  Award,
  Sparkles,
} from 'lucide-react';

export const SafetyKnowledgeView: React.FC = () => {
  const [expandedTalk, setExpandedTalk] = useState<number | null>(0);

  const toolboxTalks = [
    {
      title: 'TBT-01: Pinch Points & Machine Safety Curtains',
      duration: '5 min',
      coreMessage: 'Never bypass or bridge an optical light curtain. If a guard vibrates loose, stop the line immediately and log a hazard.',
      keyPoints: [
        'Check that optical sensors are free from machining dust.',
        'Keep hands outside fixture stroke area during actuation.',
        'Verify emergency stop pushbutton functions before shift startup.',
      ],
    },
    {
      title: 'TBT-02: Safe Battery & Electric Forklift Charging',
      duration: '7 min',
      coreMessage: 'Battery charging generates explosive hydrogen gas. Always charge in designated ventilated bays with eye wash stations.',
      keyPoints: [
        'Wear chemical apron, face shield, and rubber gloves during electrolyte top-up.',
        'No smoking, spark, or open flame within 10 meters.',
        'Ensure automatic gas extraction fan is active before plugging charger.',
      ],
    },
    {
      title: 'TBT-03: Zero Energy Verification in LOTO',
      duration: '6 min',
      coreMessage: 'Applying a padlock is not enough — you must always "TRY" to restart the machine to confirm residual kinetic, hydraulic, and pneumatic energy is zero.',
      keyPoints: [
        'Bleed hydraulic accumulators and lock pneumatic dump valves.',
        'Every person working inside has their OWN personal red padlock.',
        'Never hand your key to someone else.',
      ],
    },
    {
      title: 'TBT-04: Ergonomics & 2-Person Lifting Rule',
      duration: '5 min',
      coreMessage: 'Any object exceeding 20kg must be lifted using a mechanical manipulator or dual-team lift.',
      keyPoints: [
        'Bend at the knees, keep the load close to your torso.',
        'Never twist your spine while holding a heavy load.',
        'Report early onset wrist or back pain to OHC before it turns into chronic injury.',
      ],
    },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/80 border border-slate-800 p-4 rounded-2xl">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold text-indigo-400 uppercase tracking-wider">
              HSE KNOWLEDGE REPOSITORY & STANDARDS
            </span>
            <span className="text-[10px] px-2 py-0.2 rounded bg-slate-800 text-slate-400 font-mono border border-slate-700">
              BEST PRACTICES
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight mt-1">
            Safety Knowledge, Standards & Toolbox Talks
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Shift briefing material, foundational safety theory, and standard operating principles.
          </p>
        </div>
      </div>

      {/* Safety Foundations (Heinrich & Hierarchy) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Heinrich Triangle Card */}
        <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
          <div className="flex items-center gap-2 text-indigo-400 font-mono font-bold text-xs">
            <TrendingUp className="w-4 h-4" />
            <span>HEINRICH'S SAFETY ACCIDENT PYRAMID</span>
          </div>
          <h3 className="text-base font-bold text-white">The 300 : 29 : 1 Leading Risk Principle</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Major industrial disasters never happen out of nowhere. For every major lost-time fatality or catastrophic failure:
          </p>

          <div className="space-y-2 pt-2 text-xs font-mono">
            <div className="p-2.5 rounded-lg bg-red-950/80 border border-red-500/40 text-red-200 flex justify-between font-bold">
              <span>1 Major Catastrophic Event / Fatality</span>
              <span className="text-red-400">Lagging Metric</span>
            </div>
            <div className="p-2.5 rounded-lg bg-amber-950/80 border border-amber-500/40 text-amber-200 flex justify-between font-semibold">
              <span>29 Minor Injuries / Medical First Aids</span>
              <span className="text-amber-400">Intermediate</span>
            </div>
            <div className="p-2.5 rounded-lg bg-emerald-950/80 border border-emerald-500/40 text-emerald-200 flex justify-between font-bold">
              <span>300 Near Misses & Unsafe Conditions</span>
              <span className="text-emerald-400">Proactive Leading</span>
            </div>
          </div>
          <p className="text-[11px] text-slate-500 italic mt-2">
            Target: Eliminating hazards at the base layer (the 300) starves the apex of oxygen.
          </p>
        </div>

        {/* Hierarchy of Controls */}
        <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
          <div className="flex items-center gap-2 text-emerald-400 font-mono font-bold text-xs">
            <Layers className="w-4 h-4" />
            <span>HIERARCHY OF HAZARD CONTROLS (NIOSH / ISO 45001)</span>
          </div>
          <h3 className="text-base font-bold text-white">Most Effective to Least Effective Safeguards</h3>

          <div className="space-y-1.5 pt-1 text-xs font-mono">
            {[
              { level: '1. ELIMINATION', desc: 'Physically remove the hazard from the design', color: 'bg-emerald-900/60 border-emerald-500/50 text-emerald-200' },
              { level: '2. SUBSTITUTION', desc: 'Replace the hazard with a safer material/tool', color: 'bg-teal-900/60 border-teal-500/50 text-teal-200' },
              { level: '3. ENGINEERING CONTROLS', desc: 'Isolate people from hazard with physical interlocks', color: 'bg-cyan-900/60 border-cyan-500/50 text-cyan-200' },
              { level: '4. ADMINISTRATIVE', desc: 'Change the way people work (SOPs, permits, signage)', color: 'bg-amber-900/60 border-amber-500/50 text-amber-200' },
              { level: '5. PPE (LAST RESORT)', desc: 'Protect worker with personal gear (gloves, helmet, shoes)', color: 'bg-red-900/60 border-red-500/50 text-red-200' },
            ].map((c, i) => (
              <div key={i} className={`p-2 rounded-lg border flex items-center justify-between ${c.color}`}>
                <span className="font-bold text-[11px]">{c.level}</span>
                <span className="text-[10px] opacity-80">{c.desc}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Shift Toolbox Talks (TBT) Modules */}
      <div className="space-y-3">
        <h3 className="text-base font-bold text-white flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-amber-400" />
          <span>Shift-Start Toolbox Talks (TBT) Library</span>
        </h3>

        <div className="space-y-3">
          {toolboxTalks.map((talk, idx) => {
            const isExp = expandedTalk === idx;
            return (
              <div
                key={idx}
                className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 cursor-pointer select-none"
                onClick={() => setExpandedTalk(isExp ? null : idx)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="text-xs font-mono font-bold text-amber-400 bg-amber-950/60 px-2 py-0.5 rounded border border-amber-500/40">
                      {talk.duration}
                    </span>
                    <h4 className="font-bold text-sm text-white">{talk.title}</h4>
                  </div>
                  <button className="text-slate-400">
                    {isExp ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>
                </div>

                {isExp && (
                  <div className="pt-3 mt-3 border-t border-slate-800 space-y-2 text-xs">
                    <p className="text-slate-200 font-semibold leading-relaxed">{talk.coreMessage}</p>
                    <div className="space-y-1 pt-1">
                      <div className="text-[10px] font-mono text-cyan-400 font-bold uppercase">KEY BRIEFING POINTS:</div>
                      {talk.keyPoints.map((pt, pIdx) => (
                        <div key={pIdx} className="flex items-start gap-2 text-slate-300">
                          <span className="text-emerald-400 font-bold">•</span>
                          <span>{pt}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
