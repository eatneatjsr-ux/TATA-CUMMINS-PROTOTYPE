import React, { useState } from 'react';
import { useSafetyData } from '../context/SafetyDataContext';
import { useAuth } from '../context/AuthContext';
import { RiskAssessmentItem, RiskLevel } from '../types';
import {
  ShieldAlert,
  Plus,
  Calculator,
  CheckCircle2,
  AlertTriangle,
  Sliders,
  Layers,
  ArrowRight,
} from 'lucide-react';

export const RiskAssessmentView: React.FC = () => {
  const { riskAssessments, addRiskAssessment, updateRiskAssessmentStatus } = useSafetyData();
  const { currentUser, isSafetyOfficerOrAbove } = useAuth();

  const [showAddModal, setShowAddModal] = useState(false);
  const [activityOrArea, setActivityOrArea] = useState('');
  const [hazardIdentified, setHazardIdentified] = useState('');
  const [consequence, setConsequence] = useState('');
  const [initialLikelihood, setInitialLikelihood] = useState(4);
  const [initialSeverity, setInitialSeverity] = useState(4);
  const [controlHierarchy, setControlHierarchy] = useState<'Elimination' | 'Substitution' | 'Engineering Controls' | 'Administrative Controls' | 'PPE'>('Engineering Controls');
  const [controlDescription, setControlDescription] = useState('');
  const [residualLikelihood, setResidualLikelihood] = useState(2);
  const [residualSeverity, setResidualSeverity] = useState(2);

  // 5x5 Matrix Helper
  const calcScore = (l: number, s: number) => l * s;
  const getRiskLevel = (score: number): RiskLevel => {
    if (score >= 16) return 'CRITICAL';
    if (score >= 10) return 'HIGH';
    if (score >= 5) return 'MEDIUM';
    return 'LOW';
  };

  const getRiskBadge = (lvl: RiskLevel) => {
    switch (lvl) {
      case 'CRITICAL':
        return 'bg-red-500/20 text-red-300 border-red-500/40 font-bold animate-pulse';
      case 'HIGH':
        return 'bg-orange-500/20 text-orange-300 border-orange-500/40 font-bold';
      case 'MEDIUM':
        return 'bg-amber-500/20 text-amber-300 border-amber-500/40 font-bold';
      case 'LOW':
        return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 font-bold';
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activityOrArea || !hazardIdentified) return;

    const initialScore = calcScore(initialLikelihood, initialSeverity);
    const residualScore = calcScore(residualLikelihood, residualSeverity);

    addRiskAssessment({
      activityOrArea,
      hazardIdentified,
      consequence,
      initialRiskScore: initialScore,
      initialRiskLevel: getRiskLevel(initialScore),
      controlHierarchy,
      controlDescription,
      residualRiskScore: residualScore,
      residualRiskLevel: getRiskLevel(residualScore),
      reviewStatus: isSafetyOfficerOrAbove ? 'Approved' : 'Needs Review',
      assessedBy: `${currentUser.name} (${currentUser.employeeId})`,
    });

    setShowAddModal(false);
    setActivityOrArea('');
    setHazardIdentified('');
    setConsequence('');
    setControlDescription('');
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/80 border border-slate-800 p-4 rounded-2xl">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">
              RISK IDENTIFICATION & ASSESSMENT (HIRA)
            </span>
            <span className="text-[10px] px-2 py-0.2 rounded bg-slate-800 text-slate-400 font-mono border border-slate-700">
              5x5 QUANTITATIVE MATRIX
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight mt-1">
            Hazard Identification & Risk Assessment Register
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Evaluate raw initial risks, engineer preventative barriers, and measure residual risk reduction.
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-slate-950 font-black text-xs tracking-wider uppercase transition-all shadow-md shadow-amber-500/20 shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>+ Add HIRA Entry</span>
        </button>
      </div>

      {/* 5x5 Matrix Interactive Visualizer */}
      <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-bold text-white font-mono uppercase">
            <Calculator className="w-4 h-4 text-amber-400" />
            <span>5×5 Risk Assessment Matrix (Likelihood × Severity = Risk Score)</span>
          </div>
          <span className="text-[11px] text-slate-400 font-mono">
            Low (1-4) | Medium (5-9) | High (10-15) | Critical (16-25)
          </span>
        </div>

        {/* Matrix Grid */}
        <div className="overflow-x-auto">
          <table className="w-full text-center text-xs font-mono border-collapse min-w-[500px]">
            <thead>
              <tr>
                <th className="p-2 text-slate-500 text-left w-24">Severity ↓ / Likelihood →</th>
                <th className="p-2 bg-slate-800/80 text-slate-300 border border-slate-700">1: Rare</th>
                <th className="p-2 bg-slate-800/80 text-slate-300 border border-slate-700">2: Unlikely</th>
                <th className="p-2 bg-slate-800/80 text-slate-300 border border-slate-700">3: Possible</th>
                <th className="p-2 bg-slate-800/80 text-slate-300 border border-slate-700">4: Likely</th>
                <th className="p-2 bg-slate-800/80 text-slate-300 border border-slate-700">5: Almost Certain</th>
              </tr>
            </thead>
            <tbody>
              {[
                { s: 5, label: '5: Catastrophic' },
                { s: 4, label: '4: Major' },
                { s: 3, label: '3: Moderate' },
                { s: 2, label: '2: Minor' },
                { s: 1, label: '1: Insignificant' },
              ].map(({ s, label }) => (
                <tr key={s}>
                  <td className="p-2 text-slate-400 text-left font-semibold bg-slate-800/40 border border-slate-700">
                    {label}
                  </td>
                  {[1, 2, 3, 4, 5].map((l) => {
                    const score = l * s;
                    const level = getRiskLevel(score);
                    const cellColor =
                      level === 'CRITICAL'
                        ? 'bg-red-950/80 text-red-300 border-red-800/60 font-bold'
                        : level === 'HIGH'
                        ? 'bg-orange-950/80 text-orange-300 border-orange-800/60 font-bold'
                        : level === 'MEDIUM'
                        ? 'bg-amber-950/80 text-amber-300 border-amber-800/60'
                        : 'bg-emerald-950/80 text-emerald-300 border-emerald-800/60';

                    return (
                      <td key={l} className={`p-2 border ${cellColor} transition-colors hover:brightness-125`}>
                        <div className="font-bold text-sm">{score}</div>
                        <div className="text-[9px] uppercase tracking-tight opacity-75">{level}</div>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add HIRA Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-2xl w-full p-6 shadow-2xl space-y-4 text-slate-100 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="text-base font-bold text-white">Create New HIRA Risk Assessment</h3>
              <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-white">✕</button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 font-semibold mb-1">Process / Activity / Area *</label>
                  <input
                    type="text"
                    required
                    value={activityOrArea}
                    onChange={(e) => setActivityOrArea(e.target.value)}
                    placeholder="e.g. Laser engraving & hot stamping station"
                    className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 font-semibold mb-1">Hazard Identified *</label>
                  <input
                    type="text"
                    required
                    value={hazardIdentified}
                    onChange={(e) => setHazardIdentified(e.target.value)}
                    placeholder="e.g. Scattered laser reflection & pinch hazard"
                    className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-400 font-semibold mb-1">Potential Consequences</label>
                <input
                  type="text"
                  value={consequence}
                  onChange={(e) => setConsequence(e.target.value)}
                  placeholder="e.g. Retinal burn or hand crush injury"
                  className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              {/* Initial Risk Calculation */}
              <div className="p-3.5 rounded-xl bg-slate-800/60 border border-slate-700 space-y-2">
                <div className="font-bold text-amber-300 font-mono uppercase">1. Initial Risk (Before Extra Controls)</div>
                <div className="grid grid-cols-3 gap-3 items-center">
                  <div>
                    <label className="block text-slate-400 mb-1">Likelihood (1-5)</label>
                    <select
                      value={initialLikelihood}
                      onChange={(e) => setInitialLikelihood(Number(e.target.value))}
                      className="w-full px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-white"
                    >
                      <option value={1}>1 - Rare</option>
                      <option value={2}>2 - Unlikely</option>
                      <option value={3}>3 - Possible</option>
                      <option value={4}>4 - Likely</option>
                      <option value={5}>5 - Almost Certain</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-slate-400 mb-1">Severity (1-5)</label>
                    <select
                      value={initialSeverity}
                      onChange={(e) => setInitialSeverity(Number(e.target.value))}
                      className="w-full px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-white"
                    >
                      <option value={1}>1 - Insignificant</option>
                      <option value={2}>2 - Minor</option>
                      <option value={3}>3 - Moderate</option>
                      <option value={4}>4 - Major</option>
                      <option value={5}>5 - Catastrophic</option>
                    </select>
                  </div>
                  <div className="text-center font-mono">
                    <div className="text-[10px] text-slate-400">RAW RISK SCORE</div>
                    <div className="text-xl font-bold text-amber-400 mt-0.5">
                      {calcScore(initialLikelihood, initialSeverity)} ({getRiskLevel(calcScore(initialLikelihood, initialSeverity))})
                    </div>
                  </div>
                </div>
              </div>

              {/* Control Measure Hierarchy */}
              <div className="space-y-2">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-400 font-semibold mb-1">Hierarchy of Control Level *</label>
                    <select
                      value={controlHierarchy}
                      onChange={(e) => setControlHierarchy(e.target.value as any)}
                      className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white"
                    >
                      <option value="Elimination">1. Elimination (Physically remove hazard)</option>
                      <option value="Substitution">2. Substitution (Replace hazard)</option>
                      <option value="Engineering Controls">3. Engineering Controls (Isolate people from hazard)</option>
                      <option value="Administrative Controls">4. Administrative (Change way people work)</option>
                      <option value="PPE">5. PPE (Protect worker with gear)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-slate-400 font-semibold mb-1">Engineered Control Description *</label>
                    <input
                      type="text"
                      required
                      value={controlDescription}
                      onChange={(e) => setControlDescription(e.target.value)}
                      placeholder="e.g. Enclosed laser interlocked cage with dual safety curtain"
                      className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white"
                    />
                  </div>
                </div>
              </div>

              {/* Residual Risk Calculation */}
              <div className="p-3.5 rounded-xl bg-slate-800/60 border border-slate-700 space-y-2">
                <div className="font-bold text-emerald-400 font-mono uppercase">2. Residual Risk (With Controls In Place)</div>
                <div className="grid grid-cols-3 gap-3 items-center">
                  <div>
                    <label className="block text-slate-400 mb-1">Residual Likelihood (1-5)</label>
                    <select
                      value={residualLikelihood}
                      onChange={(e) => setResidualLikelihood(Number(e.target.value))}
                      className="w-full px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-white"
                    >
                      <option value={1}>1 - Rare</option>
                      <option value={2}>2 - Unlikely</option>
                      <option value={3}>3 - Possible</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-slate-400 mb-1">Residual Severity (1-5)</label>
                    <select
                      value={residualSeverity}
                      onChange={(e) => setResidualSeverity(Number(e.target.value))}
                      className="w-full px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-white"
                    >
                      <option value={1}>1 - Insignificant</option>
                      <option value={2}>2 - Minor</option>
                      <option value={3}>3 - Moderate</option>
                    </select>
                  </div>
                  <div className="text-center font-mono">
                    <div className="text-[10px] text-slate-400">RESIDUAL SCORE</div>
                    <div className="text-xl font-bold text-emerald-400 mt-0.5">
                      {calcScore(residualLikelihood, residualSeverity)} ({getRiskLevel(calcScore(residualLikelihood, residualSeverity))})
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-lg bg-slate-800 text-slate-300 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold"
                >
                  Save HIRA Assessment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* HIRA Registry Table */}
      <div className="space-y-3">
        <h3 className="text-base font-bold text-white">Active HIRA Safety Register</h3>

        {riskAssessments.map((hira) => (
          <div
            key={hira.id}
            className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-3 shadow-lg"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-slate-800 text-amber-400 border border-slate-700">
                  {hira.id}
                </span>
                <span className="font-bold text-sm text-white">{hira.activityOrArea}</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-mono">
                <span
                  className={`px-2 py-0.5 rounded font-bold border ${
                    hira.reviewStatus === 'Approved'
                      ? 'bg-emerald-950 text-emerald-300 border-emerald-500/40'
                      : 'bg-amber-950 text-amber-300 border-amber-500/40'
                  }`}
                >
                  {hira.reviewStatus}
                </span>
                {isSafetyOfficerOrAbove && hira.reviewStatus !== 'Approved' && (
                  <button
                    onClick={() => updateRiskAssessmentStatus(hira.id, 'Approved')}
                    className="px-2.5 py-1 rounded bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[11px]"
                  >
                    Approve
                  </button>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-xs">
              <div className="bg-slate-800/40 p-2.5 rounded-lg border border-slate-800">
                <div className="text-slate-500 text-[10px] font-mono">HAZARD & CONSEQUENCE</div>
                <div className="text-slate-200 font-semibold mt-0.5">{hira.hazardIdentified}</div>
                <div className="text-slate-400 text-[11px] mt-0.5">{hira.consequence}</div>
              </div>

              <div className="bg-slate-800/40 p-2.5 rounded-lg border border-slate-800">
                <div className="text-slate-500 text-[10px] font-mono">INITIAL RAW RISK</div>
                <div className="flex items-center gap-2 mt-1">
                  <span className={`px-2 py-0.5 rounded text-[11px] font-mono font-bold border ${getRiskBadge(hira.initialRiskLevel)}`}>
                    Score {hira.initialRiskScore} • {hira.initialRiskLevel}
                  </span>
                </div>
              </div>

              <div className="bg-slate-800/40 p-2.5 rounded-lg border border-slate-800">
                <div className="text-slate-500 text-[10px] font-mono">ENGINEERED CONTROLS</div>
                <div className="text-cyan-400 font-semibold mt-0.5 font-mono text-[11px]">{hira.controlHierarchy}</div>
                <div className="text-slate-300 text-[11px] mt-0.5">{hira.controlDescription}</div>
              </div>

              <div className="bg-slate-800/40 p-2.5 rounded-lg border border-slate-800">
                <div className="text-slate-500 text-[10px] font-mono">RESIDUAL CONTROLLED RISK</div>
                <div className="flex items-center gap-2 mt-1">
                  <span className={`px-2 py-0.5 rounded text-[11px] font-mono font-bold border ${getRiskBadge(hira.residualRiskLevel)}`}>
                    Score {hira.residualRiskScore} • {hira.residualRiskLevel}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
