import React, { useState } from 'react';
import { useSafetyData } from '../context/SafetyDataContext';
import { useAuth } from '../context/AuthContext';
import { CorrectiveAction, CAPAStatus, RiskLevel } from '../types';
import {
  CheckSquare,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Plus,
  Filter,
  User,
  ShieldCheck,
  Calendar,
} from 'lucide-react';

export const CorrectiveActionsView: React.FC = () => {
  const { correctiveActions, updateCAPAStatus, addCorrectiveAction } = useSafetyData();
  const { currentUser, isSafetyOfficerOrAbove } = useAuth();

  const [filterStatus, setFilterStatus] = useState<string>('ALL');
  const [evidenceInput, setEvidenceInput] = useState<{ [id: string]: string }>({});
  const [showCreateModal, setShowCreateModal] = useState(false);

  const [issueDescription, setIssueDescription] = useState('');
  const [actionRequired, setActionRequired] = useState('');
  const [responsiblePerson, setResponsiblePerson] = useState('Area Maintenance Lead');
  const [department, setDepartment] = useState('Plant Engineering');
  const [dueDate, setDueDate] = useState(new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]);
  const [riskLevel, setRiskLevel] = useState<RiskLevel>('HIGH');

  const filteredActions = correctiveActions.filter((ca) => {
    if (filterStatus === 'OPEN') return ca.status === 'OPEN';
    if (filterStatus === 'IN_PROGRESS') return ca.status === 'IN_PROGRESS';
    if (filterStatus === 'VERIFICATION') return ca.status === 'VERIFICATION';
    if (filterStatus === 'CLOSED') return ca.status === 'CLOSED';
    if (filterStatus === 'OVERDUE') return ca.status === 'OVERDUE' || (ca.status !== 'CLOSED' && new Date(ca.dueDate) < new Date());
    return true;
  });

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!issueDescription || !actionRequired) return;

    addCorrectiveAction({
      sourceType: 'AUDIT',
      sourceReferenceId: `AUD-REF-${Date.now()}`,
      issueDescription,
      riskLevel,
      actionRequired,
      responsiblePerson,
      department,
      dueDate,
      status: 'OPEN',
    });

    setShowCreateModal(false);
    setIssueDescription('');
    setActionRequired('');
  };

  const getStatusBadge = (status: CAPAStatus) => {
    switch (status) {
      case 'CLOSED':
        return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40';
      case 'PENDING_VERIFICATION':
        return 'bg-purple-500/20 text-purple-300 border-purple-500/40';
      case 'IN_PROGRESS':
        return 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40';
      case 'OVERDUE':
        return 'bg-red-500/20 text-red-300 border-red-500/40 animate-pulse';
      case 'OPEN':
      default:
        return 'bg-amber-500/20 text-amber-300 border-amber-500/40';
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/80 border border-slate-800 p-4 rounded-2xl">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider">
              CORRECTIVE & PREVENTIVE ACTIONS (CAPA)
            </span>
            <span className="text-[10px] px-2 py-0.2 rounded bg-slate-800 text-slate-400 font-mono border border-slate-700">
              AUDIT TRAIL VERIFIED
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight mt-1">
            CAPA Action Tracking & Verification Board
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Track safety improvements from root identification through physical execution and safety officer sign-off.
          </p>
        </div>

        <button
          onClick={() => setShowCreateModal(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-black text-xs tracking-wider uppercase transition-all shadow-md shadow-cyan-600/20 shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>+ Create Action Ticket</span>
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2 pb-2 border-b border-slate-800">
        {[
          { key: 'ALL', label: `All CAPAs (${correctiveActions.length})` },
          { key: 'OPEN', label: 'Open / Unassigned' },
          { key: 'IN_PROGRESS', label: 'In Progress' },
          { key: 'PENDING_VERIFICATION', label: 'Awaiting Sign-off' },
          { key: 'CLOSED', label: 'Verified & Closed' },
          { key: 'OVERDUE', label: 'Overdue Items' },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setFilterStatus(tab.key)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              filterStatus === tab.key
                ? 'bg-cyan-600 text-slate-950 font-bold shadow-sm'
                : 'bg-slate-800/80 text-slate-400 hover:text-slate-200'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Create Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-4 text-slate-100">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="text-base font-bold text-white">Create Corrective Action</h3>
              <button onClick={() => setShowCreateModal(false)} className="text-slate-400 hover:text-white">✕</button>
            </div>

            <form onSubmit={handleCreate} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-400 font-semibold mb-1">Issue / Deficiency Description *</label>
                <textarea
                  required
                  rows={2}
                  value={issueDescription}
                  onChange={(e) => setIssueDescription(e.target.value)}
                  placeholder="State the safety defect or audit non-conformance..."
                  className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="block text-slate-400 font-semibold mb-1">Mandatory Action Required *</label>
                <textarea
                  required
                  rows={2}
                  value={actionRequired}
                  onChange={(e) => setActionRequired(e.target.value)}
                  placeholder="State exact engineering/administrative remedy to be implemented..."
                  className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 font-semibold mb-1">Responsible Person</label>
                  <input
                    type="text"
                    required
                    value={responsiblePerson}
                    onChange={(e) => setResponsiblePerson(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 font-semibold mb-1">Target Due Date</label>
                  <input
                    type="date"
                    required
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 rounded-lg bg-slate-800 text-slate-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold"
                >
                  Assign CAPA Ticket
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CAPA List */}
      <div className="space-y-4">
        {filteredActions.map((ca) => {
          const isOverdue = ca.status !== 'CLOSED' && new Date(ca.dueDate) < new Date();
          return (
            <div
              key={ca.id}
              className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3 shadow-xl"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2.5 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-slate-800 text-cyan-400 border border-slate-700">
                    {ca.id}
                  </span>
                  <span className="text-xs font-mono text-slate-400">Source: {ca.sourceType} ({ca.sourceReferenceId})</span>
                  <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border ${getStatusBadge(ca.status)}`}>
                    {ca.status.replace('_', ' ')}
                  </span>
                  {isOverdue && ca.status !== 'CLOSED' && (
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-red-950 text-red-300 border border-red-800 animate-pulse">
                      OVERDUE
                    </span>
                  )}
                </div>

                <div className="text-xs font-mono text-slate-400 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-slate-500" />
                  <span>Due: <strong className={isOverdue ? 'text-red-400' : 'text-slate-200'}>{ca.dueDate}</strong></span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-slate-800/40 border border-slate-800">
                  <div className="text-[10px] font-mono text-slate-400 font-bold uppercase mb-1">ISSUE DETECTED</div>
                  <p className="text-slate-200">{ca.issueDescription}</p>
                </div>
                <div className="p-3 rounded-xl bg-cyan-950/20 border border-cyan-500/30">
                  <div className="text-[10px] font-mono text-cyan-400 font-bold uppercase mb-1">CORRECTIVE ACTION REQUIRED</div>
                  <p className="text-cyan-100 font-semibold">{ca.actionRequired}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-400 pt-1">
                <div>Owner: <strong className="text-slate-200">{ca.responsiblePerson}</strong> ({ca.department})</div>
                {ca.verificationOfficer && (
                  <div className="text-emerald-400">Verified by: {ca.verificationOfficer}</div>
                )}
              </div>

              {/* Action Progression Controls */}
              {ca.status !== 'CLOSED' && (
                <div className="pt-3 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
                  <input
                    type="text"
                    placeholder="Add implementation evidence or closure note..."
                    value={evidenceInput[ca.id] || ''}
                    onChange={(e) => setEvidenceInput({ ...evidenceInput, [ca.id]: e.target.value })}
                    className="flex-1 min-w-[200px] px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-white text-xs placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                  />

                  <div className="flex items-center gap-2">
                    {ca.status === 'OPEN' && (
                      <button
                        onClick={() => updateCAPAStatus(ca.id, 'IN_PROGRESS', evidenceInput[ca.id])}
                        className="px-3 py-1.5 rounded-lg bg-cyan-950 border border-cyan-500/40 text-cyan-300 font-semibold hover:bg-cyan-900"
                      >
                        Start Work →
                      </button>
                    )}
                    {ca.status === 'IN_PROGRESS' && (
                      <button
                        onClick={() => updateCAPAStatus(ca.id, 'PENDING_VERIFICATION', evidenceInput[ca.id] || 'Remediation completed. Ready for inspection.')}
                        className="px-3 py-1.5 rounded-lg bg-purple-950 border border-purple-500/40 text-purple-300 font-semibold hover:bg-purple-900"
                      >
                        Request Verification →
                      </button>
                    )}
                    {(ca.status === 'PENDING_VERIFICATION' || isSafetyOfficerOrAbove) && (
                      <button
                        onClick={() => updateCAPAStatus(ca.id, 'CLOSED', evidenceInput[ca.id] || 'Physically inspected and signed off by Safety Lead.')}
                        className="px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold flex items-center gap-1.5"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Verify & Sign Off Close</span>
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
