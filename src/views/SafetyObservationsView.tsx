import React, { useState } from 'react';
import { useSafetyData } from '../context/SafetyDataContext';
import { useAuth } from '../context/AuthContext';
import { ObservationType, SafetyObservation } from '../types';
import {
  ClipboardCheck,
  CheckCircle2,
  AlertTriangle,
  Plus,
  ThumbsUp,
  Award,
  Activity,
  Heart,
} from 'lucide-react';

export const SafetyObservationsView: React.FC = () => {
  const { observations, addObservation, kpiMetrics } = useSafetyData();
  const { currentUser } = useAuth();

  const [showModal, setShowModal] = useState(false);
  const [type, setType] = useState<ObservationType>('SAFE_ACT');
  const [department, setDepartment] = useState('Assembly Line 1');
  const [workArea, setWorkArea] = useState('Sub-Assembly Bay 2');
  const [observedBehavior, setObservedBehavior] = useState('');
  const [feedbackGiven, setFeedbackGiven] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!observedBehavior) return;

    addObservation({
      type,
      department,
      workArea,
      observedBehavior,
      feedbackGiven: feedbackGiven || (type === 'SAFE_ACT' ? 'Praised technician for positive safety compliance.' : 'Reminded technician of safe standard.'),
      observerName: `${currentUser.name} (${currentUser.employeeId})`,
      observerRole: currentUser.role,
    });

    setShowModal(false);
    setObservedBehavior('');
    setFeedbackGiven('');
  };

  const safeCount = observations.filter((o) => o.type === 'SAFE_ACT' || o.type === 'SAFE_CONDITION').length;
  const unsafeCount = observations.length - safeCount;

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/80 border border-slate-800 p-4 rounded-2xl">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider">
              BEHAVIOR-BASED SAFETY (BBS)
            </span>
            <span className="text-[10px] px-2 py-0.2 rounded bg-slate-800 text-slate-400 font-mono border border-slate-700">
              POSITIVE REINFORCEMENT
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight mt-1">
            Safety Observations & Cultural Engagement
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Log safe behaviors to reinforce culture, and intervene coachingly on unsafe conditions.
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-600 hover:from-emerald-400 hover:to-cyan-500 text-slate-950 font-black text-xs tracking-wider uppercase transition-all shadow-md shadow-emerald-500/20 shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>+ Log BBS Observation</span>
        </button>
      </div>

      {/* Culture Metric Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-2xl bg-gradient-to-br from-emerald-950/50 to-slate-900 border border-emerald-500/30 flex items-center justify-between">
          <div>
            <div className="text-xs font-mono text-emerald-400 uppercase font-semibold">Safe Behavior Index</div>
            <div className="text-3xl font-black text-white mt-0.5">{kpiMetrics.safeBehaviorRate}%</div>
            <div className="text-[10px] text-slate-400 mt-1">Positive Safety Observations</div>
          </div>
          <Award className="w-10 h-10 text-emerald-400 opacity-80" />
        </div>

        <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
          <div>
            <div className="text-xs font-mono text-cyan-400 uppercase font-semibold">Safe Acts Recorded</div>
            <div className="text-3xl font-black text-emerald-400 mt-0.5">{safeCount}</div>
            <div className="text-[10px] text-slate-400 mt-1">Praised in Shift Huddles</div>
          </div>
          <ThumbsUp className="w-10 h-10 text-cyan-400 opacity-80" />
        </div>

        <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
          <div>
            <div className="text-xs font-mono text-amber-400 uppercase font-semibold">Coaching Interventions</div>
            <div className="text-3xl font-black text-amber-400 mt-0.5">{unsafeCount}</div>
            <div className="text-[10px] text-slate-400 mt-1">Constructive Dialogues</div>
          </div>
          <Activity className="w-10 h-10 text-amber-400 opacity-80" />
        </div>
      </div>

      {/* Add Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-4 text-slate-100">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="text-base font-bold text-white">Log Behavior-Based Safety Observation</h3>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-white">✕</button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-400 font-semibold mb-1">Observation Type *</label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { key: 'SAFE_ACT', label: '✓ Safe Act (Praise)', color: 'bg-emerald-950/60 border-emerald-500/50 text-emerald-300' },
                    { key: 'SAFE_CONDITION', label: '✓ Safe Condition', color: 'bg-emerald-950/60 border-emerald-500/50 text-emerald-300' },
                    { key: 'UNSAFE_ACT', label: '⚠ Unsafe Act (Coach)', color: 'bg-amber-950/60 border-amber-500/50 text-amber-300' },
                    { key: 'UNSAFE_CONDITION', label: '⚠ Unsafe Condition', color: 'bg-amber-950/60 border-amber-500/50 text-amber-300' },
                  ].map((item) => (
                    <button
                      type="button"
                      key={item.key}
                      onClick={() => setType(item.key as ObservationType)}
                      className={`p-2.5 rounded-lg border text-xs font-bold transition-all text-left ${
                        type === item.key ? `${item.color} ring-2 ring-white/20` : 'bg-slate-800 border-slate-700 text-slate-400'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 font-semibold mb-1">Department</label>
                  <input
                    type="text"
                    required
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 font-semibold mb-1">Work Location</label>
                  <input
                    type="text"
                    required
                    value={workArea}
                    onChange={(e) => setWorkArea(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-400 font-semibold mb-1">Observed Behavior / Condition *</label>
                <textarea
                  required
                  rows={2}
                  value={observedBehavior}
                  onChange={(e) => setObservedBehavior(e.target.value)}
                  placeholder="e.g. Technician used designated mechanical lifting aid instead of manual lifting..."
                  className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white"
                />
              </div>

              <div>
                <label className="block text-slate-400 font-semibold mb-1">Feedback Given to Personnel</label>
                <input
                  type="text"
                  value={feedbackGiven}
                  onChange={(e) => setFeedbackGiven(e.target.value)}
                  placeholder="e.g. Acknowledged safe ergonomic practice in front of shift team..."
                  className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 rounded-lg bg-slate-800 text-slate-300 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold"
                >
                  Save Observation
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Observations Stream */}
      <div className="space-y-3">
        <h3 className="text-base font-bold text-white">Recent Shop-Floor Safety Observations</h3>

        {observations.map((obs) => {
          const isSafe = obs.type === 'SAFE_ACT' || obs.type === 'SAFE_CONDITION';
          return (
            <div
              key={obs.id}
              className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-lg"
            >
              <div className="flex items-start gap-3">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold shrink-0 border ${
                    isSafe
                      ? 'bg-emerald-950/70 border-emerald-500/40 text-emerald-400'
                      : 'bg-amber-950/70 border-amber-500/40 text-amber-400'
                  }`}
                >
                  {isSafe ? <CheckCircle2 className="w-5 h-5" /> : <AlertTriangle className="w-5 h-5" />}
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border ${
                        isSafe ? 'bg-emerald-950 text-emerald-300 border-emerald-500/40' : 'bg-amber-950 text-amber-300 border-amber-500/40'
                      }`}
                    >
                      {obs.type.replace('_', ' ')}
                    </span>
                    <span className="text-xs font-mono text-slate-400">{obs.department} • {obs.workArea}</span>
                  </div>

                  <p className="text-xs text-slate-200 font-medium mt-1 leading-relaxed">{obs.observedBehavior}</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">Feedback: <span className="text-slate-300 italic">{obs.feedbackGiven}</span></p>
                </div>
              </div>

              <div className="text-right text-xs font-mono text-slate-500 shrink-0">
                <div>Observer: <span className="text-slate-300">{obs.observerName}</span></div>
                <div className="text-[10px] mt-0.5">{obs.createdAt.split('T')[0]}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
