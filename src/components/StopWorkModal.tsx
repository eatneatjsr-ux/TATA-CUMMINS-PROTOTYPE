import React, { useState } from 'react';
import { useSafetyData } from '../context/SafetyDataContext';
import { useAuth } from '../context/AuthContext';
import { RiskLevel } from '../types';
import {
  HandMetal,
  X,
  AlertOctagon,
  ShieldCheck,
  CheckCircle2,
  Users,
  Camera,
} from 'lucide-react';

interface StopWorkModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const StopWorkModal: React.FC<StopWorkModalProps> = ({ isOpen, onClose }) => {
  const { addStopWork } = useSafetyData();
  const { currentUser } = useAuth();

  const [location, setLocation] = useState('Assembly Zone A (Line 1)');
  const [department, setDepartment] = useState('Assembly & Sub-Assembly');
  const [workActivity, setWorkActivity] = useState('');
  const [hazardIdentified, setHazardIdentified] = useState('');
  const [whyWorkWasStopped, setWhyWorkWasStopped] = useState('');
  const [immediateRisk, setImmediateRisk] = useState<RiskLevel>('CRITICAL');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [photoAttached, setPhotoAttached] = useState(false);
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!workActivity || !whyWorkWasStopped) return;

    const report = addStopWork({
      location,
      department,
      workActivity,
      hazardIdentified: hazardIdentified || 'Imminent risk to workforce safety detected during operation.',
      whyWorkWasStopped,
      immediateRisk,
      reportedBy: isAnonymous ? 'Anonymous Shop-Floor Personnel' : `${currentUser.name} (${currentUser.employeeId})`,
      isAnonymous,
      status: 'SUBMITTED',
      photoUrl: photoAttached ? 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&q=80' : undefined,
    });

    setSubmittedId(report.id);
  };

  const handleResetAndClose = () => {
    setSubmittedId(null);
    setWorkActivity('');
    setHazardIdentified('');
    setWhyWorkWasStopped('');
    setPhotoAttached(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto animate-in fade-in duration-150">
      <div className="bg-[#121622] border-2 border-red-500/60 rounded-2xl max-w-2xl w-full p-6 shadow-2xl relative my-8 text-slate-100 max-h-[90vh] flex flex-col">
        {/* Top Warning Banner */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-red-600/20 border border-red-500/50 flex items-center justify-center text-red-400">
              <HandMetal className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="text-[11px] font-mono text-red-400 font-bold uppercase tracking-wider">
                UNCONDITIONAL STOP WORK AUTHORITY
              </div>
              <h2 className="text-xl font-black text-white tracking-tight">
                IF IT IS UNSAFE, STOP.
              </h2>
            </div>
          </div>
          <button
            onClick={handleResetAndClose}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Motivational Empowerment Statement */}
        <div className="my-3 p-3.5 rounded-xl bg-gradient-to-r from-red-950/60 via-slate-900 to-amber-950/40 border border-red-500/30 text-xs text-red-200">
          <div className="font-bold text-white flex items-center gap-2">
            <AlertOctagon className="w-4 h-4 text-red-400" />
            <span>“Stopping unsafe work is a safety intervention — not a failure.”</span>
          </div>
          <p className="text-[11px] text-slate-300 mt-1">
            Every employee and contractor has the full authority and responsibility to stop any activity where risk controls are compromised without fear of reprisal.
          </p>
        </div>

        {submittedId ? (
          <div className="py-8 text-center flex flex-col items-center justify-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-red-500/20 border border-red-500/50 text-red-400 flex items-center justify-center animate-pulse">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div>
              <div className="text-xs font-mono text-red-400 uppercase tracking-wider font-semibold">
                INTERVENTION ESCALATED TO LEADERSHIP
              </div>
              <h3 className="text-2xl font-bold text-white mt-1">
                Stop-Work Event Registered ({submittedId})
              </h3>
              <p className="text-sm text-slate-400 mt-2 max-w-md mx-auto">
                Shift Supervisor and Area Safety Officer have received immediate alert notifications. Work must remain suspended until proper controls are verified.
              </p>
            </div>

            {/* Escalation Timeline */}
            <div className="w-full max-w-md bg-slate-900/90 border border-slate-800 rounded-xl p-4 text-left">
              <div className="text-xs font-mono text-slate-400 font-semibold mb-2">ESCALATION CHAIN:</div>
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-emerald-400 font-bold">1. Employee ✓</span>
                <span className="text-slate-600">→</span>
                <span className="text-amber-400 font-bold">2. Supervisor (Reviewing)</span>
                <span className="text-slate-600">→</span>
                <span className="text-slate-400">3. Safety Officer</span>
                <span className="text-slate-600">→</span>
                <span className="text-slate-400">4. HSE Mgr</span>
              </div>
            </div>

            <button
              onClick={handleResetAndClose}
              className="mt-4 px-6 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-sm tracking-wide transition-all shadow-lg shadow-red-600/30"
            >
              Close & View Escalation Status
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto space-y-4 pr-1 custom-scrollbar mt-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Work Location *</label>
                <input
                  type="text"
                  required
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white text-xs focus:outline-none focus:border-red-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Department</label>
                <input
                  type="text"
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white text-xs focus:outline-none focus:border-red-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">
                Work Activity Being Performed *
              </label>
              <input
                type="text"
                required
                value={workActivity}
                onChange={(e) => setWorkActivity(e.target.value)}
                placeholder="e.g. Scissor lift maintenance at 7m height; Chemical tank transfer..."
                className="w-full px-3.5 py-2.5 rounded-lg bg-slate-800 border border-slate-700 text-white text-sm focus:outline-none focus:border-red-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">
                Specific Unsafe Condition or Hazard Observed
              </label>
              <input
                type="text"
                value={hazardIdentified}
                onChange={(e) => setHazardIdentified(e.target.value)}
                placeholder="e.g. No harness tie-off, bypassed safety door interlock, fuel leakage"
                className="w-full px-3.5 py-2.5 rounded-lg bg-slate-800 border border-slate-700 text-white text-sm focus:outline-none focus:border-red-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-red-300 uppercase tracking-wide mb-1">
                Why Work Was Stopped (Immediate Concern) *
              </label>
              <textarea
                required
                rows={3}
                value={whyWorkWasStopped}
                onChange={(e) => setWhyWorkWasStopped(e.target.value)}
                placeholder="Explain the imminent danger and why continuing the task was deemed unsafe..."
                className="w-full px-3.5 py-2.5 rounded-lg bg-slate-800 border border-red-500/40 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-red-500"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Immediate Risk Level</label>
                <select
                  value={immediateRisk}
                  onChange={(e) => setImmediateRisk(e.target.value as RiskLevel)}
                  className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white text-xs focus:outline-none focus:border-red-500"
                >
                  <option value="CRITICAL">CRITICAL — Imminent Danger / Life Threat</option>
                  <option value="HIGH">HIGH — Severe Injury Potential</option>
                  <option value="MEDIUM">MEDIUM — Process/Asset Breach</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Evidence Photo</label>
                <button
                  type="button"
                  onClick={() => setPhotoAttached(!photoAttached)}
                  className={`w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold border transition-colors ${
                    photoAttached ? 'bg-emerald-950/60 border-emerald-500 text-emerald-300' : 'bg-slate-800 border-slate-700 text-slate-300'
                  }`}
                >
                  <Camera className="w-4 h-4 text-amber-400" />
                  <span>{photoAttached ? '✓ Photo Attached' : 'Attach Photo'}</span>
                </button>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
              <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isAnonymous}
                  onChange={(e) => setIsAnonymous(e.target.checked)}
                  className="rounded bg-slate-800 border-slate-700 text-red-500 focus:ring-0"
                />
                <span>Submit as Anonymous Stop-Work</span>
              </label>

              <div className="text-xs text-slate-400">
                Reporter: <span className="text-slate-200 font-semibold">{isAnonymous ? 'Anonymous' : currentUser.name}</span>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
              <button
                type="button"
                onClick={handleResetAndClose}
                className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-black text-xs tracking-wider uppercase transition-all shadow-lg shadow-red-600/30 flex items-center gap-2"
              >
                <HandMetal className="w-4 h-4" />
                <span>CONFIRM STOP WORK</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
