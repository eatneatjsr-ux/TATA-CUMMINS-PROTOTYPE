import React, { useState } from 'react';
import { useSafetyData } from '../context/SafetyDataContext';
import {
  GitFork,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  ArrowDown,
  Layers,
  Plus,
  Send,
  BookOpen,
} from 'lucide-react';

export const RootCauseView: React.FC = () => {
  const { addCorrectiveAction } = useSafetyData();

  const [incidentTitle, setIncidentTitle] = useState('Forklift mast struck overhead cable tray near bay 4');
  const [whySteps, setWhySteps] = useState<string[]>([
    'Why did the mast strike the cable tray? -> Forklift was driven with mast elevated at 4.2m height.',
    'Why was the mast elevated while driving? -> Operator had just retrieved a high pallet and did not lower mast before moving.',
    'Why did the operator move before lowering? -> In a rush to clear pedestrian walkway and lacked high-mast travel alarm.',
    'Why was there no high-mast travel alarm? -> Older forklift model was not retrofitted with height limiter switch.',
    'ROOT CAUSE (Why 5): Fleet engineering specification lacked mandatory auto-creep and mast height interlocks on older rolling stock.',
  ]);
  const [isGeneratingAI, setIsGeneratingAI] = useState(false);
  const [committedCapaId, setCommittedCapaId] = useState<string | null>(null);

  // 6M Fishbone Factors
  const fishboneCategories = [
    { name: 'MAN (People / Training)', items: ['Operator rushing to beat line cycle', 'Inadequate refresher on high-mast transit'] },
    { name: 'MACHINE (Equipment / Interlocks)', items: ['No mast height travel limiter interlock', 'Visual height indicator faded'] },
    { name: 'METHOD (SOP / Procedures)', items: ['Standard Work permitted simultaneous drive-lower maneuver'] },
    { name: 'MATERIAL (Loads / Parts)', items: ['Over-height custom pallet stack obstructing forward view'] },
    { name: 'MEASUREMENT (Inspection)', items: ['Daily pre-shift checklist did not mandate mast clearance check'] },
    { name: 'MILIEU (Workplace Environment)', items: ['Low-hanging utility cable tray at 4.5m in transit corridor'] },
  ];

  const handleGenerateAI5Why = async () => {
    if (!incidentTitle) return;
    setIsGeneratingAI(true);
    try {
      const res = await fetch('/api/gemini/rca-generator', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ incidentTitle, incidentDetails: 'Industrial plant event' }),
      });
      const data = await res.json();
      if (data.whys && Array.isArray(data.whys)) {
        setWhySteps(data.whys);
      }
    } catch (e) {
      console.error('AI 5-Why error', e);
    } finally {
      setIsGeneratingAI(false);
    }
  };

  const handleUpdateWhy = (index: number, val: string) => {
    const updated = [...whySteps];
    updated[index] = val;
    setWhySteps(updated);
  };

  const handleCommitCAPA = () => {
    const rootCauseText = whySteps[whySteps.length - 1] || 'Root cause identified through 5-Why analysis.';
    const capa = addCorrectiveAction({
      sourceType: 'INCIDENT',
      sourceReferenceId: `5WHY-${Date.now()}`,
      issueDescription: `5-Why Investigation for: ${incidentTitle}`,
      riskLevel: 'HIGH',
      actionRequired: `Implement systemic barrier: ${rootCauseText}`,
      responsiblePerson: 'Plant HSE Engineering Lead',
      department: 'Operations & Facilities',
      dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      status: 'OPEN',
    });
    setCommittedCapaId(capa.id);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/80 border border-slate-800 p-4 rounded-2xl">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider">
              ROOT CAUSE ANALYSIS (RCA)
            </span>
            <span className="text-[10px] px-2 py-0.2 rounded bg-slate-800 text-slate-400 font-mono border border-slate-700">
              5-WHY & ISHIKAWA 6M
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight mt-1">
            Systemic Root Cause Investigation Workbench
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Dig past superficial symptoms to uncover systemic failures and engineer foolproof barriers.
          </p>
        </div>
      </div>

      {/* Incident Input & AI Generator */}
      <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1">
            Incident / Problem Statement for 5-Why Analysis *
          </label>
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              value={incidentTitle}
              onChange={(e) => setIncidentTitle(e.target.value)}
              placeholder="e.g. Robot arm collision with fixture during tooling changeover..."
              className="flex-1 px-3.5 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs focus:outline-none focus:border-cyan-500"
            />
            <button
              onClick={handleGenerateAI5Why}
              disabled={isGeneratingAI || !incidentTitle}
              className="px-4 py-2.5 rounded-xl bg-cyan-950 hover:bg-cyan-900/80 border border-cyan-500/40 text-cyan-300 font-semibold text-xs flex items-center justify-center gap-2 transition-colors shrink-0 disabled:opacity-50"
            >
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span>{isGeneratingAI ? 'Generating 5-Why...' : 'AI Auto 5-Why'}</span>
            </button>
          </div>
        </div>

        {/* 5-Why Cascade */}
        <div className="space-y-3 pt-2">
          {whySteps.map((stepText, idx) => (
            <div key={idx} className="space-y-1">
              <div className="flex items-center gap-2">
                <div
                  className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 font-mono ${
                    idx === whySteps.length - 1
                      ? 'bg-amber-500 text-slate-950'
                      : 'bg-slate-800 text-cyan-400 border border-slate-700'
                  }`}
                >
                  {idx === whySteps.length - 1 ? 'ROOT' : `W${idx + 1}`}
                </div>
                <div className="text-xs font-bold text-slate-300">
                  {idx === whySteps.length - 1 ? 'Root Cause (Systemic Core)' : `Level ${idx + 1} Why Question & Finding`}
                </div>
              </div>

              <textarea
                rows={2}
                value={stepText}
                onChange={(e) => handleUpdateWhy(idx, e.target.value)}
                className={`w-full px-3 py-2 rounded-xl text-xs font-mono focus:outline-none ${
                  idx === whySteps.length - 1
                    ? 'bg-amber-950/30 border border-amber-500/50 text-amber-200 focus:border-amber-400'
                    : 'bg-slate-800/80 border border-slate-700 text-slate-200 focus:border-cyan-500'
                }`}
              />

              {idx < whySteps.length - 1 && (
                <div className="flex justify-center my-0.5">
                  <ArrowDown className="w-3.5 h-3.5 text-slate-600" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Commit to CAPA action */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-slate-800">
          <div className="text-xs text-slate-400">
            {committedCapaId ? (
              <span className="text-emerald-400 font-bold">
                ✓ CAPA Ticket {committedCapaId} created from this Root Cause investigation!
              </span>
            ) : (
              <span>Ready to transform this root cause into an enforced corrective action?</span>
            )}
          </div>

          <button
            onClick={handleCommitCAPA}
            disabled={!!committedCapaId}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-slate-950 font-black text-xs tracking-wider uppercase transition-all shadow-md shadow-amber-500/20 disabled:opacity-50"
          >
            + Create Corrective Action (CAPA) from RCA
          </button>
        </div>
      </div>

      {/* 6M Ishikawa (Fishbone) Diagram Visualization */}
      <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4">
        <div className="flex items-center justify-between">
          <div className="text-xs font-bold text-white font-mono uppercase flex items-center gap-2">
            <Layers className="w-4 h-4 text-indigo-400" />
            <span>6M Ishikawa Fishbone Cause & Effect Framework</span>
          </div>
          <span className="text-[10px] text-slate-400 font-mono">Systemic Multi-Factor Analysis</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {fishboneCategories.map((cat, idx) => (
            <div key={idx} className="p-3.5 rounded-xl bg-slate-800/50 border border-slate-700/70 space-y-2">
              <div className="text-xs font-mono font-bold text-indigo-300">{cat.name}</div>
              <ul className="space-y-1.5 text-xs text-slate-300">
                {cat.items.map((item, itemIdx) => (
                  <li key={itemIdx} className="flex items-start gap-2">
                    <span className="text-indigo-400 font-bold">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
