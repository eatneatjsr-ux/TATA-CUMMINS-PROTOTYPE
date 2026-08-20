import React, { useState } from 'react';
import { useSafetyData } from '../context/SafetyDataContext';
import { useAuth } from '../context/AuthContext';
import { NearMissReport, NearMissStatus, RiskLevel, HazardCategory } from '../types';
import {
  Eye,
  Plus,
  GitFork,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  TrendingUp,
  ShieldCheck,
  ChevronRight,
  Layers,
  Sparkles,
} from 'lucide-react';

interface NearMissViewProps {
  onSelectTab: (tab: string) => void;
}

export const NearMissView: React.FC<NearMissViewProps> = ({ onSelectTab }) => {
  const { nearMisses, addNearMiss, advanceNearMissStage } = useSafetyData();
  const { currentUser, isSafetyOfficerOrAbove } = useAuth();

  const [showReportForm, setShowReportForm] = useState(false);
  const [title, setTitle] = useState('');
  const [workArea, setWorkArea] = useState('Assembly Zone B');
  const [category, setCategory] = useState<HazardCategory>('Lifting & Rigging');
  const [whatHappened, setWhatHappened] = useState('');
  const [whatCouldHaveHappened, setWhatCouldHaveHappened] = useState('');
  const [potentialSeverity, setPotentialSeverity] = useState<RiskLevel>('HIGH');
  const [immediateActionTaken, setImmediateActionTaken] = useState('');

  const [activeTabFilter, setActiveTabFilter] = useState<'ALL' | 'OPEN' | 'INVESTIGATING' | 'CLOSED'>('ALL');

  const filteredNearMisses = nearMisses.filter((nm) => {
    if (activeTabFilter === 'OPEN') return nm.status === 'REPORTED' || nm.status === 'LOGGED';
    if (activeTabFilter === 'INVESTIGATING') return nm.status === 'UNDER_REVIEW' || nm.status === 'INVESTIGATION_IN_PROGRESS';
    if (activeTabFilter === 'CLOSED') return nm.status === 'ACTION_ASSIGNED' || nm.status === 'CLOSED';
    return true;
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !whatHappened || !whatCouldHaveHappened) return;

    addNearMiss({
      title,
      workArea,
      category,
      whatHappened,
      whatCouldHaveHappened,
      potentialSeverity,
      immediateActionTaken: immediateActionTaken || 'Inspected area and briefed shift team.',
      status: 'REPORTED',
      reportedBy: `${currentUser.name} (${currentUser.employeeId})`,
      isAnonymous: false,
    });

    setShowReportForm(false);
    setTitle('');
    setWhatHappened('');
    setWhatCouldHaveHappened('');
    setImmediateActionTaken('');
  };

  const getStageStep = (status: NearMissStatus) => {
    switch (status) {
      case 'REPORTED':
        return 1;
      case 'LOGGED':
        return 2;
      case 'UNDER_REVIEW':
        return 3;
      case 'INVESTIGATION_IN_PROGRESS':
        return 4;
      case 'ACTION_ASSIGNED':
      case 'CLOSED':
        return 5;
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/80 border border-slate-800 p-4 rounded-2xl">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold text-indigo-400 uppercase tracking-wider">
              NEAR MISS INTELLIGENCE
            </span>
            <span className="text-[10px] px-2 py-0.2 rounded bg-slate-800 text-slate-400 font-mono border border-slate-700">
              LEADING SAFETY INDICATOR
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight mt-1">
            Near Miss Reporting & 5-Stage Lifecycle
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Every near-miss investigated is a potential serious injury prevented tomorrow.
          </p>
        </div>

        <button
          onClick={() => setShowReportForm(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 text-white font-bold text-xs tracking-wider uppercase transition-all shadow-md shadow-indigo-500/20 shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>+ Log Near Miss</span>
        </button>
      </div>

      {/* Heinrich Theory Banner */}
      <div className="p-4 rounded-2xl bg-gradient-to-r from-indigo-950/40 via-slate-900 to-purple-950/30 border border-indigo-500/30 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold">
            <TrendingUp className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-bold text-indigo-300">Heinrich Safety Triangle Ratio (300 : 29 : 1)</div>
            <p className="text-xs text-slate-300 mt-0.5">
              For every 1 major incident, there are 29 minor injuries and 300 near-miss events. Catching risks at the base prevents severe harm.
            </p>
          </div>
        </div>
        <button
          onClick={() => onSelectTab('knowledge')}
          className="text-xs font-semibold text-indigo-400 hover:underline shrink-0"
        >
          Learn HSE Principles →
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 border-b border-slate-800 pb-3">
        {(
          [
            { key: 'ALL', label: `All Near Misses (${nearMisses.length})` },
            { key: 'OPEN', label: 'Reported & Logged' },
            { key: 'INVESTIGATING', label: 'Under 5-Why Investigation' },
            { key: 'CLOSED', label: 'Action Assigned & Closed' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTabFilter(tab.key)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              activeTabFilter === tab.key
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'bg-slate-800/80 text-slate-400 hover:text-slate-200'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* New Report Form Modal */}
      {showReportForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-xl w-full p-6 shadow-2xl space-y-4 text-slate-100">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Eye className="w-5 h-5 text-indigo-400" />
                <h3 className="text-base font-bold text-white">Log Near-Miss Observation</h3>
              </div>
              <button
                onClick={() => setShowReportForm(false)}
                className="text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Near Miss Summary / Title *</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Crane load sling unhooked during engine block transfer..."
                  className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-xs text-white focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Work Area *</label>
                  <input
                    type="text"
                    required
                    value={workArea}
                    onChange={(e) => setWorkArea(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-xs text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Potential Severity</label>
                  <select
                    value={potentialSeverity}
                    onChange={(e) => setPotentialSeverity(e.target.value as RiskLevel)}
                    className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-xs text-white focus:outline-none focus:border-indigo-500"
                  >
                    <option value="CRITICAL">CRITICAL (Could cause fatality/major injury)</option>
                    <option value="HIGH">HIGH (Could cause lost-time injury)</option>
                    <option value="MEDIUM">MEDIUM (Minor medical impact)</option>
                    <option value="LOW">LOW (First aid potential)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">What Exactly Happened? *</label>
                <textarea
                  required
                  rows={2}
                  value={whatHappened}
                  onChange={(e) => setWhatHappened(e.target.value)}
                  placeholder="State the factual sequence of events..."
                  className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-xs text-white focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-amber-300 mb-1">What COULD Have Happened? (Risk Potential) *</label>
                <textarea
                  required
                  rows={2}
                  value={whatCouldHaveHappened}
                  onChange={(e) => setWhatCouldHaveHappened(e.target.value)}
                  placeholder="e.g. Engine block could have fallen onto technician's foot..."
                  className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-amber-500/40 text-xs text-white focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Immediate On-The-Spot Action Taken</label>
                <input
                  type="text"
                  value={immediateActionTaken}
                  onChange={(e) => setImmediateActionTaken(e.target.value)}
                  placeholder="e.g. Cleared hoist area and tagged out defective sling..."
                  className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-xs text-white focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowReportForm(false)}
                  className="px-4 py-2 rounded-lg bg-slate-800 text-xs text-slate-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs"
                >
                  Submit Near Miss Report
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Near Miss List */}
      <div className="space-y-4">
        {filteredNearMisses.map((nm) => {
          const step = getStageStep(nm.status);
          return (
            <div
              key={nm.id}
              className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4 shadow-xl"
            >
              {/* Header Info */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                    {nm.id}
                  </span>
                  <h3 className="font-bold text-sm text-white">{nm.title}</h3>
                </div>
                <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                  <span>Area: {nm.workArea}</span>
                  <span>•</span>
                  <span>{nm.createdAt.split('T')[0]}</span>
                </div>
              </div>

              {/* Descriptions */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-slate-800/50 border border-slate-800">
                  <div className="text-[10px] font-mono text-slate-400 font-bold uppercase mb-1">
                    WHAT HAPPENED
                  </div>
                  <p className="text-slate-200 leading-relaxed">{nm.whatHappened}</p>
                </div>
                <div className="p-3 rounded-xl bg-amber-950/20 border border-amber-500/30">
                  <div className="text-[10px] font-mono text-amber-400 font-bold uppercase mb-1">
                    POTENTIAL SEVERITY / WHAT COULD HAVE HAPPENED
                  </div>
                  <p className="text-amber-200 leading-relaxed">{nm.whatCouldHaveHappened}</p>
                </div>
              </div>

              {/* 5-Stage Lifecycle Visualizer */}
              <div>
                <div className="text-[10px] font-mono text-slate-400 uppercase font-semibold mb-2 flex items-center justify-between">
                  <span>5-STAGE NEAR MISS LIFECYCLE PROGRESSION</span>
                  <span className="text-indigo-400 font-bold">Stage {step} of 5: {nm.status.replace('_', ' ')}</span>
                </div>

                <div className="grid grid-cols-5 gap-1.5 text-center text-[10px] font-mono font-semibold">
                  {[
                    { s: 1, label: '1. Reported' },
                    { s: 2, label: '2. Logged & Triaged' },
                    { s: 3, label: '3. Under Review' },
                    { s: 4, label: '4. 5-Why Investigation' },
                    { s: 5, label: '5. Action & Shared' },
                  ].map((stage) => {
                    const isDone = step >= stage.s;
                    const isCurrent = step === stage.s;
                    return (
                      <div
                        key={stage.s}
                        className={`p-2 rounded-lg border transition-all ${
                          isCurrent
                            ? 'bg-indigo-600 text-white border-indigo-400 shadow-md font-bold'
                            : isDone
                            ? 'bg-emerald-950/60 text-emerald-300 border-emerald-500/40'
                            : 'bg-slate-800/40 text-slate-500 border-slate-800'
                        }`}
                      >
                        {stage.label}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Bottom Actions for Next Stage */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-800 text-xs">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onSelectTab('root_cause')}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-indigo-300 font-semibold border border-slate-700"
                  >
                    <GitFork className="w-3.5 h-3.5" />
                    <span>Open 5-Why Root Cause Tool</span>
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  {nm.status === 'REPORTED' && (
                    <button
                      onClick={() => advanceNearMissStage(nm.id, 'LOGGED')}
                      className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-bold"
                    >
                      Advance to Triage →
                    </button>
                  )}
                  {nm.status === 'LOGGED' && (
                    <button
                      onClick={() => advanceNearMissStage(nm.id, 'UNDER_REVIEW')}
                      className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-bold"
                    >
                      Assign Safety Review →
                    </button>
                  )}
                  {nm.status === 'UNDER_REVIEW' && (
                    <button
                      onClick={() => advanceNearMissStage(nm.id, 'INVESTIGATION_IN_PROGRESS')}
                      className="px-3 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white font-bold"
                    >
                      Launch 5-Why Investigation →
                    </button>
                  )}
                  {nm.status === 'INVESTIGATION_IN_PROGRESS' && (
                    <button
                      onClick={() => advanceNearMissStage(nm.id, 'CLOSED', 'Primary mechanical interlock calibrated and shared with all shift leads.')}
                      className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold flex items-center gap-1"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Complete & Share Learning</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
