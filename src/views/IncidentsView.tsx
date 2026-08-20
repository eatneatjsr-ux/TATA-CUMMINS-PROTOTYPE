import React, { useState } from 'react';
import { useSafetyData } from '../context/SafetyDataContext';
import { useAuth } from '../context/AuthContext';
import { IncidentReport, IncidentStage, IncidentType } from '../types';
import {
  Activity,
  Plus,
  ShieldAlert,
  CheckCircle2,
  AlertCircle,
  FileSpreadsheet,
  GitFork,
  ArrowRight,
} from 'lucide-react';

interface IncidentsViewProps {
  onSelectTab: (tab: string) => void;
}

export const IncidentsView: React.FC<IncidentsViewProps> = ({ onSelectTab }) => {
  const { incidents, addIncident, advanceIncidentStage } = useSafetyData();
  const { currentUser, isSafetyOfficerOrAbove } = useAuth();

  const [showAddModal, setShowAddModal] = useState(false);
  const [title, setTitle] = useState('');
  const [type, setType] = useState<IncidentType>('FIRST_AID');
  const [workArea, setWorkArea] = useState('Assembly Zone A');
  const [description, setDescription] = useState('');
  const [injuryDetails, setInjuryDetails] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description) return;

    addIncident({
      title,
      type,
      workArea,
      department: 'Manufacturing Operations',
      description,
      injuryDetails: injuryDetails || 'Minor first aid treated at OHC.',
      stage: 'RESPONSE_AND_SECURED',
      reportedBy: `${currentUser.name} (${currentUser.employeeId})`,
    });

    setShowAddModal(false);
    setTitle('');
    setDescription('');
    setInjuryDetails('');
  };

  const getStageLabel = (stage: IncidentStage) => {
    switch (stage) {
      case 'RESPONSE_AND_SECURED':
        return '1. Area Secured & Immediate Response';
      case 'MEDICAL_ATTENTION':
        return '2. Medical Triage & OHC Care';
      case 'INVESTIGATION':
        return '3. 5-Why & RCA Investigation';
      case 'CORRECTIVE_ACTIONS_ASSIGNED':
        return '4. CAPA Assigned & Engineering Controls';
      case 'CLOSED_AND_ALERT_PUBLISHED':
        return '5. Closed & Safety Alert Published';
    }
  };

  const getStageNumber = (stage: IncidentStage) => {
    switch (stage) {
      case 'RESPONSE_AND_SECURED':
        return 1;
      case 'MEDICAL_ATTENTION':
        return 2;
      case 'INVESTIGATION':
        return 3;
      case 'CORRECTIVE_ACTIONS_ASSIGNED':
        return 4;
      case 'CLOSED_AND_ALERT_PUBLISHED':
        return 5;
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/80 border border-slate-800 p-4 rounded-2xl">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold text-red-400 uppercase tracking-wider">
              INCIDENT RESPONSE & INVESTIGATION
            </span>
            <span className="text-[10px] px-2 py-0.2 rounded bg-slate-800 text-slate-400 font-mono border border-slate-700">
              5-STAGE RIGOROUS GOVERNANCE
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight mt-1">
            Workplace Incidents & Investigation Lifecycle
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Transparent incident recording, root-cause 5-Why analysis, systemic corrective actions, and shared learnings.
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs tracking-wider uppercase transition-all shadow-md shadow-red-600/20 shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>+ Register Incident</span>
        </button>
      </div>

      {/* Safety Notice */}
      <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Activity className="w-5 h-5 text-emerald-400" />
          <div>
            <div className="text-xs font-bold text-white">Current Plant Safety Record (Demo Facility)</div>
            <div className="text-xs text-slate-400">Zero Lost Time Injuries (LTI) in the current operational quarter.</div>
          </div>
        </div>
        <div className="text-xs font-mono font-bold text-emerald-400 bg-emerald-950/60 px-3 py-1.5 rounded-lg border border-emerald-500/40">
          PROACTIVE RISK CONTAINMENT ACTIVE
        </div>
      </div>

      {/* New Incident Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-xl w-full p-6 shadow-2xl space-y-4 text-slate-100">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="text-base font-bold text-white">Register Industrial Incident</h3>
              <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-white">✕</button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Incident Summary *</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Superficial finger pinch during sub-assembly jig clamp..."
                  className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-xs text-white focus:outline-none focus:border-red-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Incident Type</label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value as IncidentType)}
                    className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-xs text-white focus:outline-none focus:border-red-500"
                  >
                    <option value="FIRST_AID">First Aid Case (FAC)</option>
                    <option value="MEDICAL_TREATMENT">Medical Treatment Case (MTC)</option>
                    <option value="LOST_TIME">Lost Time Injury (LTI)</option>
                    <option value="PROPERTY_DAMAGE">Property / Asset Damage</option>
                    <option value="ENVIRONMENTAL">Environmental Release</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Work Location *</label>
                  <input
                    type="text"
                    required
                    value={workArea}
                    onChange={(e) => setWorkArea(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-xs text-white focus:outline-none focus:border-red-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Detailed Event Description *</label>
                <textarea
                  required
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Explain sequence of events, personnel involved, and immediate safeguards applied..."
                  className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-xs text-white focus:outline-none focus:border-red-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Injury or Medical Assessment Details</label>
                <input
                  type="text"
                  value={injuryDetails}
                  onChange={(e) => setInjuryDetails(e.target.value)}
                  placeholder="e.g. Cleansed and bandaged at Gate 2 OHC. Worker cleared for full duties."
                  className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-xs text-white focus:outline-none focus:border-red-500"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-lg bg-slate-800 text-xs text-slate-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-red-600 hover:bg-red-500 text-white font-bold text-xs"
                >
                  Save & Initiate Response
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Incidents Stream */}
      <div className="space-y-4">
        {incidents.map((incident) => {
          const stepNum = getStageNumber(incident.stage);
          return (
            <div key={incident.id} className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4 shadow-xl">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-red-500/20 text-red-300 border border-red-500/30">
                    {incident.id}
                  </span>
                  <h3 className="font-bold text-sm text-white">{incident.title}</h3>
                </div>
                <div className="text-xs font-mono text-slate-400">
                  <span>Type: <strong className="text-amber-400">{incident.type}</strong></span> • <span>{incident.workArea}</span>
                </div>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed bg-slate-800/40 p-3 rounded-xl border border-slate-800">
                {incident.description}
              </p>

              {incident.injuryDetails && (
                <div className="text-xs bg-slate-800/20 p-2.5 rounded-lg border border-slate-800 text-slate-400 font-mono">
                  Medical Status: <span className="text-slate-200">{incident.injuryDetails}</span>
                </div>
              )}

              {/* 5 Stage visual steps */}
              <div>
                <div className="text-[10px] font-mono text-slate-400 uppercase font-semibold mb-2 flex items-center justify-between">
                  <span>INVESTIGATION & REMEDIATION PIPELINE</span>
                  <span className="text-amber-400 font-bold">{getStageLabel(incident.stage)}</span>
                </div>

                <div className="grid grid-cols-5 gap-1.5 text-center text-[10px] font-mono font-semibold">
                  {[
                    { s: 1, label: '1. Secured' },
                    { s: 2, label: '2. Medical OHC' },
                    { s: 3, label: '3. 5-Why RCA' },
                    { s: 4, label: '4. CAPA Assigned' },
                    { s: 5, label: '5. Closed & Shared' },
                  ].map((st) => (
                    <div
                      key={st.s}
                      className={`p-2 rounded-lg border ${
                        stepNum === st.s
                          ? 'bg-amber-500/20 text-amber-300 border-amber-500 shadow-md font-bold'
                          : stepNum > st.s
                          ? 'bg-emerald-950/60 text-emerald-300 border-emerald-500/40'
                          : 'bg-slate-800/40 text-slate-500 border-slate-800'
                      }`}
                    >
                      {st.label}
                    </div>
                  ))}
                </div>
              </div>

              {/* Next Stage Advances */}
              <div className="flex items-center justify-between pt-3 border-t border-slate-800 text-xs">
                <button
                  onClick={() => onSelectTab('root_cause')}
                  className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold border border-slate-700"
                >
                  <GitFork className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Launch 5-Why RCA Workbench</span>
                </button>

                <div className="flex items-center gap-2">
                  {incident.stage === 'RESPONSE_AND_SECURED' && (
                    <button
                      onClick={() => advanceIncidentStage(incident.id, 'MEDICAL_ATTENTION')}
                      className="px-3 py-1.5 rounded-lg bg-red-600 hover:bg-red-500 text-white font-bold"
                    >
                      Advance to Medical Evaluation →
                    </button>
                  )}
                  {incident.stage === 'MEDICAL_ATTENTION' && (
                    <button
                      onClick={() => advanceIncidentStage(incident.id, 'INVESTIGATION')}
                      className="px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-white font-bold"
                    >
                      Initiate Formal RCA →
                    </button>
                  )}
                  {incident.stage === 'INVESTIGATION' && (
                    <button
                      onClick={() => advanceIncidentStage(incident.id, 'CORRECTIVE_ACTIONS_ASSIGNED', { rootCauseSummary: 'Pinch point guard clearance inadequate during high-speed cycle.' })}
                      className="px-3 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white font-bold"
                    >
                      Assign CAPA Actions →
                    </button>
                  )}
                  {incident.stage === 'CORRECTIVE_ACTIONS_ASSIGNED' && (
                    <button
                      onClick={() => advanceIncidentStage(incident.id, 'CLOSED_AND_ALERT_PUBLISHED', { lessonLearned: 'All line jigs retrofitted with secondary proximity sensors.' })}
                      className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold flex items-center gap-1"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Verify Closure & Publish Safety Alert</span>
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
