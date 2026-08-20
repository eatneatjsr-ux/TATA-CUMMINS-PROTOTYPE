import React, { useState } from 'react';
import { useSafetyData } from '../context/SafetyDataContext';
import { useAuth } from '../context/AuthContext';
import { HazardCategory, HazardStatus, RiskLevel, HazardReport } from '../types';
import {
  AlertTriangle,
  Search,
  Filter,
  Plus,
  Flame,
  CheckCircle2,
  Clock,
  User,
  ShieldCheck,
  Eye,
  Camera,
  ExternalLink,
  ChevronRight,
} from 'lucide-react';

interface HazardsViewProps {
  onOpenReportModal: () => void;
  onSelectTab: (tab: string) => void;
}

export const HazardsView: React.FC<HazardsViewProps> = ({ onOpenReportModal, onSelectTab }) => {
  const { hazards, updateHazardStatus } = useSafetyData();
  const { currentUser, isSafetyOfficerOrAbove } = useAuth();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [selectedRisk, setSelectedRisk] = useState<string>('ALL');
  const [selectedStatus, setSelectedStatus] = useState<string>('ALL');
  const [selectedHazard, setSelectedHazard] = useState<HazardReport | null>(null);

  const categories: HazardCategory[] = [
    'Machine Safety',
    'Vehicle / Forklift',
    'Hand Safety',
    'Ergonomics',
    'Electrical',
    'Fire',
    'Chemical',
    'Slip / Trip / Fall',
    'Lifting & Rigging',
    'Work at Height',
    'Confined Space',
    'Hot Work',
    'Lockout / Tagout',
    'PPE',
    'Contractor Safety',
    'Environmental',
    'Other',
  ];

  const filteredHazards = hazards.filter((h) => {
    const matchesSearch =
      h.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      h.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      h.workArea.toLowerCase().includes(searchTerm.toLowerCase()) ||
      h.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'ALL' || h.category === selectedCategory;
    const matchesRisk = selectedRisk === 'ALL' || h.riskLevel === selectedRisk;
    const matchesStatus = selectedStatus === 'ALL' || h.status === selectedStatus;
    return matchesSearch && matchesCategory && matchesRisk && matchesStatus;
  });

  const getRiskBadge = (risk: RiskLevel) => {
    switch (risk) {
      case 'CRITICAL':
        return 'bg-red-500/20 text-red-300 border-red-500/40 animate-pulse';
      case 'HIGH':
        return 'bg-orange-500/20 text-orange-300 border-orange-500/40';
      case 'MEDIUM':
        return 'bg-amber-500/20 text-amber-300 border-amber-500/40';
      case 'LOW':
        return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40';
    }
  };

  const getStatusBadge = (status: HazardStatus) => {
    switch (status) {
      case 'CLOSED':
        return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40';
      case 'IN_PROGRESS':
        return 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40';
      case 'PENDING_VERIFICATION':
        return 'bg-purple-500/20 text-purple-300 border-purple-500/40';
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
            <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">
              HAZARD MANAGEMENT REGISTRY
            </span>
            <span className="text-[10px] px-2 py-0.2 rounded bg-slate-800 text-slate-400 font-mono border border-slate-700">
              ISO 45001 COMPLIANT
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight mt-1">
            Hazard Identification & Control Hub
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Identify hazards, assign engineering barriers, track remediation progress, and close risks.
          </p>
        </div>

        <button
          onClick={onOpenReportModal}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-slate-950 font-black text-xs tracking-wider uppercase transition-all shadow-md shadow-amber-500/20 shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>+ Report New Hazard</span>
        </button>
      </div>

      {/* Filters Bar */}
      <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-2xl space-y-3">
        <div className="flex flex-col md:flex-row gap-3">
          {/* Search Box */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by ID, title, work area, or keywords..."
              className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-800 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
            />
          </div>

          {/* Category Filter */}
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-xs text-white focus:outline-none focus:border-amber-500"
          >
            <option value="ALL">All Categories ({hazards.length})</option>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          {/* Risk Level Filter */}
          <select
            value={selectedRisk}
            onChange={(e) => setSelectedRisk(e.target.value)}
            className="px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-xs text-white focus:outline-none focus:border-amber-500"
          >
            <option value="ALL">All Risk Levels</option>
            <option value="CRITICAL">Critical Risk</option>
            <option value="HIGH">High Risk</option>
            <option value="MEDIUM">Medium Risk</option>
            <option value="LOW">Low Risk</option>
          </select>

          {/* Status Filter */}
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-xs text-white focus:outline-none focus:border-amber-500"
          >
            <option value="ALL">All Statuses</option>
            <option value="OPEN">Open</option>
            <option value="IN_PROGRESS">In Progress</option>
            <option value="PENDING_VERIFICATION">Pending Verification</option>
            <option value="CLOSED">Closed / Resolved</option>
          </select>
        </div>

        {/* Filter Quick Pills */}
        <div className="flex items-center gap-2 pt-2 border-t border-slate-800 text-xs text-slate-400">
          <span>Active filter results:</span>
          <span className="font-mono font-bold text-amber-400">{filteredHazards.length} hazards found</span>
        </div>
      </div>

      {/* Hazards Table & Grid */}
      <div className="grid grid-cols-1 gap-3">
        {filteredHazards.length === 0 ? (
          <div className="text-center py-12 bg-slate-900/60 border border-slate-800 rounded-2xl">
            <AlertTriangle className="w-8 h-8 text-slate-500 mx-auto mb-2" />
            <p className="text-sm font-semibold text-slate-300">No hazard records match your filter criteria.</p>
            <p className="text-xs text-slate-500 mt-1">Try resetting search filters or report a new hazard.</p>
          </div>
        ) : (
          filteredHazards.map((hazard) => (
            <div
              key={hazard.id}
              className="p-4 rounded-xl bg-slate-900/80 hover:bg-slate-800/80 border border-slate-800 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="flex items-start gap-3.5 flex-1">
                <div
                  className={`w-12 h-12 rounded-xl flex flex-col items-center justify-center font-bold text-xs shrink-0 border ${getRiskBadge(
                    hazard.riskLevel
                  )}`}
                >
                  <span className="text-[10px] font-mono leading-none">RISK</span>
                  <span className="text-xs">{(hazard.riskLevel || 'MED').slice(0, 4)}</span>
                </div>

                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-bold text-sm text-white">{hazard.title}</span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700">
                      {hazard.id}
                    </span>
                    <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border ${getStatusBadge(hazard.status)}`}>
                      {hazard.status.replace('_', ' ')}
                    </span>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed max-w-2xl">{hazard.description}</p>

                  <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-400 pt-1 font-mono">
                    <span>
                      Area: <strong className="text-slate-200">{hazard.workArea}</strong>
                    </span>
                    <span>•</span>
                    <span>
                      Category: <strong className="text-amber-400">{hazard.category}</strong>
                    </span>
                    <span>•</span>
                    <span>
                      Reporter: <strong className="text-slate-200">{hazard.reportedBy}</strong>
                    </span>
                    {hazard.assignedTo && (
                      <>
                        <span>•</span>
                        <span>
                          Assigned: <strong className="text-cyan-400">{hazard.assignedTo}</strong>
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* Action Buttons & Status Changer */}
              <div className="flex items-center gap-2 shrink-0 self-end md:self-center">
                {hazard.photoUrl && (
                  <button
                    onClick={() => setSelectedHazard(hazard)}
                    className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-400 border border-slate-700 text-xs"
                    title="View Evidence Photo"
                  >
                    <Camera className="w-4 h-4" />
                  </button>
                )}

                {/* Status Updater for Supervisors/Safety Officers */}
                {hazard.status !== 'CLOSED' ? (
                  <div className="flex items-center gap-1.5">
                    {hazard.status === 'OPEN' && (
                      <button
                        onClick={() => updateHazardStatus(hazard.id, 'IN_PROGRESS', 'Area Safety Lead')}
                        className="px-3 py-1.5 rounded-lg bg-cyan-950 border border-cyan-500/40 text-cyan-300 hover:bg-cyan-900 text-xs font-semibold"
                      >
                        Start Remediation
                      </button>
                    )}
                    {hazard.status === 'IN_PROGRESS' && (
                      <button
                        onClick={() => updateHazardStatus(hazard.id, 'PENDING_VERIFICATION')}
                        className="px-3 py-1.5 rounded-lg bg-purple-950 border border-purple-500/40 text-purple-300 hover:bg-purple-900 text-xs font-semibold"
                      >
                        Submit for Verification
                      </button>
                    )}
                    {(hazard.status === 'PENDING_VERIFICATION' || isSafetyOfficerOrAbove) && (
                      <button
                        onClick={() => updateHazardStatus(hazard.id, 'CLOSED')}
                        className="px-3 py-1.5 rounded-lg bg-emerald-950 border border-emerald-500/40 text-emerald-300 hover:bg-emerald-900 text-xs font-semibold flex items-center gap-1"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Verify & Close</span>
                      </button>
                    )}
                  </div>
                ) : (
                  <div className="text-right">
                    <span className="text-xs text-emerald-400 font-bold flex items-center gap-1">
                      <CheckCircle2 className="w-4 h-4" /> Closed
                    </span>
                    <span className="text-[10px] text-slate-500 font-mono">
                      {hazard.closedAt ? hazard.closedAt.split('T')[0] : 'Resolved'}
                    </span>
                  </div>
                )}

                <button
                  onClick={() => setSelectedHazard(hazard)}
                  className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold"
                >
                  Details
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Hazard Detail Modal Lightbox */}
      {selectedHazard && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-2xl w-full p-6 shadow-2xl space-y-4 text-slate-100 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded border ${getRiskBadge(selectedHazard.riskLevel)}`}>
                  {selectedHazard.riskLevel} RISK
                </span>
                <h3 className="text-base font-bold text-white">{selectedHazard.id}</h3>
              </div>
              <button
                onClick={() => setSelectedHazard(null)}
                className="text-slate-400 hover:text-white p-1"
              >
                ✕
              </button>
            </div>

            <div>
              <h4 className="text-lg font-bold text-white">{selectedHazard.title}</h4>
              <p className="text-xs text-slate-300 mt-2 leading-relaxed bg-slate-800/60 p-3 rounded-xl border border-slate-800">
                {selectedHazard.description}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="bg-slate-800/40 p-3 rounded-xl border border-slate-800">
                <div className="text-slate-400 font-mono text-[10px]">POTENTIAL CONSEQUENCE</div>
                <div className="text-white font-medium mt-0.5">{selectedHazard.potentialConsequence}</div>
              </div>
              <div className="bg-slate-800/40 p-3 rounded-xl border border-slate-800">
                <div className="text-slate-400 font-mono text-[10px]">IMMEDIATE ACTION TAKEN</div>
                <div className="text-white font-medium mt-0.5">{selectedHazard.immediateActionTaken}</div>
              </div>
            </div>

            {selectedHazard.photoUrl && (
              <div>
                <div className="text-xs font-mono text-slate-400 mb-1.5">EVIDENCE PHOTOGRAPH</div>
                <img
                  src={selectedHazard.photoUrl}
                  alt="Hazard evidence"
                  className="w-full h-56 object-cover rounded-xl border border-slate-700"
                  referrerPolicy="no-referrer"
                />
              </div>
            )}

            {/* Hierarchy of Controls Suggestion */}
            <div className="p-3.5 rounded-xl bg-amber-950/30 border border-amber-500/30 text-xs text-amber-200">
              <div className="font-bold flex items-center gap-1.5 text-amber-300">
                <ShieldCheck className="w-4 h-4" /> Hierarchy of Controls Guidance
              </div>
              <p className="text-[11px] text-slate-300 mt-1">
                Prefer Engineering Controls (interlocks, physical guards, ventilation) and Elimination before relying solely on Administrative rules or PPE.
              </p>
            </div>

            <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-800">
              <button
                onClick={() => setSelectedHazard(null)}
                className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold"
              >
                Close Window
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
