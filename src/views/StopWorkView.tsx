import React, { useState } from 'react';
import { useSafetyData } from '../context/SafetyDataContext';
import { useAuth } from '../context/AuthContext';
import { StopWorkStatus } from '../types';
import {
  HandMetal,
  AlertOctagon,
  ShieldCheck,
  CheckCircle2,
  Users,
  Clock,
  ArrowRight,
  Plus,
  ShieldAlert,
  AlertTriangle,
} from 'lucide-react';

interface StopWorkViewProps {
  onOpenStopWorkModal: () => void;
}

export const StopWorkView: React.FC<StopWorkViewProps> = ({ onOpenStopWorkModal }) => {
  const { stopWorkReports, updateStopWorkStatus } = useSafetyData();
  const { currentUser, isManagerOrAbove, isSafetyOfficerOrAbove } = useAuth();

  const [controlNotes, setControlNotes] = useState<{ [key: string]: string }>({});

  const handleAdvanceStatus = (id: string, nextStatus: StopWorkStatus) => {
    const note = controlNotes[id] || 'Intervention reviewed and verified safe.';
    updateStopWorkStatus(id, nextStatus, {
      controlImplemented: nextStatus === 'CONTROL_IMPLEMENTED' ? note : undefined,
      learningShared: nextStatus === 'CLOSED' ? note : undefined,
    });
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Top Hero Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-br from-red-950 via-[#161016] to-[#121622] border-2 border-red-500/50 shadow-2xl relative overflow-hidden">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-2xl bg-red-600/30 border-2 border-red-500 flex items-center justify-center text-red-400 shrink-0 shadow-lg shadow-red-600/20">
              <HandMetal className="w-8 h-8 animate-pulse" />
            </div>
            <div>
              <div className="text-xs font-mono text-red-400 font-bold uppercase tracking-wider">
                UNCONDITIONAL SAFETY AUTHORITY
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                IF IT IS UNSAFE, STOP.
              </h2>
              <p className="text-sm font-semibold text-red-200 mt-1 max-w-xl">
                “Stopping unsafe work is a safety intervention — not a failure.”
              </p>
            </div>
          </div>

          <button
            onClick={onOpenStopWorkModal}
            className="px-6 py-3 rounded-xl bg-red-600 hover:bg-red-500 text-white font-black text-xs tracking-wider uppercase transition-all shadow-xl shadow-red-600/30 flex items-center gap-2 shrink-0 border border-red-400 active:scale-95"
          >
            <HandMetal className="w-4 h-4" />
            <span>INITIATE STOP WORK NOW</span>
          </button>
        </div>
      </div>

      {/* Authority Charter Statement */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
        <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
          <div className="font-bold text-white flex items-center gap-2 mb-1">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Universal Right & Duty</span>
          </div>
          <p className="text-slate-400 leading-relaxed">
            Every team member, technician, and contractor has the absolute authority to stop work without hesitation.
          </p>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
          <div className="font-bold text-white flex items-center gap-2 mb-1">
            <Users className="w-4 h-4 text-cyan-400" />
            <span>No Reprisal Guarantee</span>
          </div>
          <p className="text-slate-400 leading-relaxed">
            Safety leadership supports any sincere intervention. Production pressures will never override human safety.
          </p>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
          <div className="font-bold text-white flex items-center gap-2 mb-1">
            <AlertOctagon className="w-4 h-4 text-amber-400" />
            <span>Structured Escalation</span>
          </div>
          <p className="text-slate-400 leading-relaxed">
            Work remains halted until root hazards are eliminated or engineered controls are verified by authorized leads.
          </p>
        </div>
      </div>

      {/* Stop Work Log List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <span>Active & Historic Stop-Work Interventions</span>
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700">
              {stopWorkReports.length} Recorded
            </span>
          </h3>
        </div>

        {stopWorkReports.map((report) => {
          const isPending = report.status !== 'CLOSED' && report.status !== 'RESTARTED';
          return (
            <div
              key={report.id}
              className={`p-5 rounded-2xl border transition-all ${
                isPending
                  ? 'bg-slate-900/95 border-red-500/60 shadow-xl shadow-red-950/30'
                  : 'bg-slate-900/70 border-slate-800'
              }`}
            >
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-800">
                <div className="flex items-center gap-2.5">
                  <span
                    className={`text-xs font-mono font-bold px-2.5 py-1 rounded border ${
                      isPending ? 'bg-red-500/20 text-red-300 border-red-500/40 animate-pulse' : 'bg-slate-800 text-slate-400 border-slate-700'
                    }`}
                  >
                    {report.id}
                  </span>
                  <span className="font-bold text-sm text-white">{report.workActivity}</span>
                </div>
                <div className="text-xs font-mono text-slate-400">
                  <span>Location: <strong className="text-slate-200">{report.location}</strong></span> • <span>{report.createdAt.split('T')[0]}</span>
                </div>
              </div>

              {/* Body */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs my-3">
                <div className="p-3 rounded-xl bg-red-950/20 border border-red-500/30">
                  <div className="text-[10px] font-mono text-red-400 uppercase font-bold mb-1">
                    WHY WORK WAS STOPPED
                  </div>
                  <p className="text-red-100 font-semibold">{report.whyWorkWasStopped}</p>
                  <p className="text-[11px] text-slate-400 mt-1">Hazard: {report.hazardIdentified}</p>
                </div>

                <div className="p-3 rounded-xl bg-slate-800/40 border border-slate-800">
                  <div className="text-[10px] font-mono text-slate-400 uppercase font-bold mb-1">
                    INTERVENTION DETAILS
                  </div>
                  <div className="space-y-1 text-slate-300">
                    <div>Reporter: <strong className="text-white">{report.reportedBy}</strong></div>
                    <div>Immediate Risk: <strong className="text-amber-400">{report.immediateRisk}</strong></div>
                    {report.controlImplemented && (
                      <div>Control: <strong className="text-emerald-400">{report.controlImplemented}</strong></div>
                    )}
                  </div>
                </div>
              </div>

              {/* Status and Escalation Pathway */}
              <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
                <div className="text-[10px] font-mono text-slate-400 uppercase font-semibold mb-2 flex items-center justify-between">
                  <span>ESCALATION PROGRESSION:</span>
                  <span className="text-amber-400 font-bold font-mono">STATUS: {report.status.replace('_', ' ')}</span>
                </div>

                <div className="grid grid-cols-5 gap-1.5 text-center text-[10px] font-mono font-semibold">
                  {[
                    { key: 'SUBMITTED', label: '1. Stopped' },
                    { key: 'SUPERVISOR_REVIEW', label: '2. Sup Review' },
                    { key: 'CONTROL_IMPLEMENTED', label: '3. Controls Added' },
                    { key: 'RESTARTED', label: '4. Restarted' },
                    { key: 'CLOSED', label: '5. Closed' },
                  ].map((step, idx) => {
                    const statusOrder = ['SUBMITTED', 'SUPERVISOR_REVIEW', 'CONTROL_IMPLEMENTED', 'RESTARTED', 'CLOSED'];
                    const currentIdx = statusOrder.indexOf(report.status);
                    const stepIdx = statusOrder.indexOf(step.key);
                    const isDone = currentIdx >= stepIdx;
                    return (
                      <div
                        key={step.key}
                        className={`p-2 rounded-lg border ${
                          isDone
                            ? 'bg-emerald-950/60 text-emerald-300 border-emerald-500/40 font-bold'
                            : 'bg-slate-800/40 text-slate-500 border-slate-800'
                        }`}
                      >
                        {step.label}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Lead Action Controls */}
              {isPending && isManagerOrAbove && (
                <div className="pt-3 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
                  <input
                    type="text"
                    placeholder="Enter control implementation or restart notes..."
                    value={controlNotes[report.id] || ''}
                    onChange={(e) => setControlNotes({ ...controlNotes, [report.id]: e.target.value })}
                    className="flex-1 min-w-[200px] px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-amber-500"
                  />

                  <div className="flex items-center gap-2 shrink-0">
                    {report.status === 'SUBMITTED' && (
                      <button
                        onClick={() => handleAdvanceStatus(report.id, 'SUPERVISOR_REVIEW')}
                        className="px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold"
                      >
                        Supervisor Acknowledge →
                      </button>
                    )}
                    {report.status === 'SUPERVISOR_REVIEW' && (
                      <button
                        onClick={() => handleAdvanceStatus(report.id, 'CONTROL_IMPLEMENTED')}
                        className="px-3 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold"
                      >
                        Confirm Controls Implemented →
                      </button>
                    )}
                    {report.status === 'CONTROL_IMPLEMENTED' && (
                      <button
                        onClick={() => handleAdvanceStatus(report.id, 'RESTARTED')}
                        className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold flex items-center gap-1"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Authorize Safe Work Restart</span>
                      </button>
                    )}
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
