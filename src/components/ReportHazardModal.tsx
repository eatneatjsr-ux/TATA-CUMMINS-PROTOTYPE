import React, { useState } from 'react';
import { useSafetyData } from '../context/SafetyDataContext';
import { useAuth } from '../context/AuthContext';
import { HazardCategory, RiskLevel } from '../types';
import {
  X,
  AlertTriangle,
  Camera,
  Sparkles,
  ShieldAlert,
  CheckCircle2,
  Upload,
  UserCheck,
  Zap,
} from 'lucide-react';

interface ReportHazardModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ReportHazardModal: React.FC<ReportHazardModalProps> = ({ isOpen, onClose }) => {
  const { addHazard } = useSafetyData();
  const { currentUser } = useAuth();

  const [title, setTitle] = useState('');
  const [workArea, setWorkArea] = useState('Assembly Zone A');
  const [department, setDepartment] = useState('Assembly & Sub-Assembly');
  const [exactLocation, setExactLocation] = useState('');
  const [category, setCategory] = useState<HazardCategory>('Machine Safety');
  const [description, setDescription] = useState('');
  const [potentialConsequence, setPotentialConsequence] = useState('');
  const [existingControl, setExistingControl] = useState('');
  const [immediateActionTaken, setImmediateActionTaken] = useState('');
  const [riskLevel, setRiskLevel] = useState<RiskLevel>('HIGH');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);

  const [isAnalyzingAI, setIsAnalyzingAI] = useState(false);
  const [submittedReportId, setSubmittedReportId] = useState<string | null>(null);
  const [quickMode, setQuickMode] = useState(false);

  if (!isOpen) return null;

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

  const handleAIAnalyze = async () => {
    if (!description && !title) return;
    setIsAnalyzingAI(true);
    try {
      const res = await fetch('/api/gemini/analyze-hazard', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rawDescription: `${title}. ${description}` }),
      });
      const data = await res.json();
      if (data.suggestedCategory && categories.includes(data.suggestedCategory)) {
        setCategory(data.suggestedCategory);
      }
      if (data.suggestedRiskLevel) {
        setRiskLevel(data.suggestedRiskLevel);
      }
      if (data.possibleConsequences) {
        setPotentialConsequence(data.possibleConsequences);
      }
      if (data.immediateControls && Array.isArray(data.immediateControls)) {
        setImmediateActionTaken(data.immediateControls.join('; '));
      }
    } catch (e) {
      console.error('AI Analysis failed', e);
    } finally {
      setIsAnalyzingAI(false);
    }
  };

  const handleSimulatePhoto = () => {
    setPhotoPreview('https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=80');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description) return;

    const report = addHazard({
      title,
      workArea,
      department,
      exactLocation: exactLocation || `${workArea} - Area Checkpoint`,
      category,
      description,
      potentialConsequence: potentialConsequence || 'Uncontrolled risk could result in operational incident.',
      existingControl: existingControl || 'Standard visual alert signage',
      immediateActionTaken: immediateActionTaken || 'Flagged area and notified shift lead.',
      riskLevel,
      status: 'OPEN',
      photoUrl: photoPreview || undefined,
      reportedBy: isAnonymous ? 'Anonymous Reporter' : `${currentUser.name} (${currentUser.employeeId})`,
      reporterRole: currentUser.role,
      isAnonymous,
    });

    setSubmittedReportId(report.id);
  };

  const handleResetAndClose = () => {
    setSubmittedReportId(null);
    setTitle('');
    setDescription('');
    setExactLocation('');
    setPotentialConsequence('');
    setExistingControl('');
    setImmediateActionTaken('');
    setPhotoPreview(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto animate-in fade-in duration-150">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-3xl w-full p-6 shadow-2xl relative my-8 text-slate-100 max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-black text-white tracking-wide flex items-center gap-2">
                <span>DIGITAL HAZARD REPORT</span>
                <span className="text-xs px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30 font-mono">
                  SF-2026-FORM
                </span>
              </h2>
              <p className="text-xs text-slate-400">
                Identify hazards. Intervene early. Log potential risks before an injury occurs.
              </p>
            </div>
          </div>
          <button
            onClick={handleResetAndClose}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        {submittedReportId ? (
          <div className="py-12 text-center flex flex-col items-center justify-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center animate-bounce">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div>
              <div className="text-xs font-mono text-emerald-400 uppercase tracking-wider font-semibold">
                REGISTRATION SUCCESSFUL
              </div>
              <h3 className="text-2xl font-bold text-white mt-1">Thank you. Your observation has been registered.</h3>
              <p className="text-sm text-slate-400 mt-2 max-w-md mx-auto">
                Your report has been logged into the SAFETY360 database. A tracking Corrective Action (CAPA) ticket has been auto-assigned for investigation.
              </p>
            </div>

            <div className="bg-slate-800/80 border border-slate-700 rounded-xl px-6 py-4 mt-2">
              <div className="text-xs text-slate-400 font-mono">SAFETY REPORT TRACKING ID</div>
              <div className="text-2xl font-black text-amber-400 font-mono tracking-wider mt-1">
                {submittedReportId}
              </div>
            </div>

            <button
              onClick={handleResetAndClose}
              className="mt-6 px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm tracking-wide transition-all shadow-lg shadow-amber-500/20"
            >
              Done & Return to Dashboard
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto space-y-4 pr-1 mt-4 custom-scrollbar">
            {/* Quick 30-sec mobile toggle */}
            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-800/50 border border-slate-700/60">
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-amber-400" />
                <span className="text-xs font-bold text-slate-200">Mobile Fast-Report Mode (30-45s Target)</span>
              </div>
              <button
                type="button"
                onClick={() => setQuickMode(!quickMode)}
                className={`text-xs px-2.5 py-1 rounded-md font-semibold transition-colors ${
                  quickMode ? 'bg-amber-500 text-slate-950 font-bold' : 'bg-slate-700 text-slate-300'
                }`}
              >
                {quickMode ? 'Fast Mode ON' : 'Full Form'}
              </button>
            </div>

            {/* Title & AI Auto-Triage */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1">
                Hazard Title / Summary *
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Missing machine guarding on Conveyor Drive 4B..."
                  className="flex-1 px-3.5 py-2.5 rounded-lg bg-slate-800 border border-slate-700 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-amber-500"
                />
                <button
                  type="button"
                  onClick={handleAIAnalyze}
                  disabled={isAnalyzingAI || !title}
                  className="px-3.5 py-2 rounded-lg bg-cyan-950 border border-cyan-500/40 text-cyan-300 hover:bg-cyan-900/60 text-xs font-semibold flex items-center gap-1.5 disabled:opacity-50 transition-colors shrink-0"
                  title="Use Gemini AI to classify category, risk, consequences, and immediate controls"
                >
                  <Sparkles className="w-4 h-4 text-cyan-400" />
                  <span>{isAnalyzingAI ? 'Analyzing...' : 'AI Auto-Triage'}</span>
                </button>
              </div>
            </div>

            {/* Location Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Work Area *</label>
                <select
                  value={workArea}
                  onChange={(e) => setWorkArea(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white text-xs focus:outline-none focus:border-amber-500"
                >
                  <option value="Assembly Zone A">Assembly Zone A</option>
                  <option value="Assembly Zone B">Assembly Zone B</option>
                  <option value="Material Handling">Material Handling</option>
                  <option value="Warehouse">Warehouse & Logistics</option>
                  <option value="Testing">Testing & Dyno Cells</option>
                  <option value="Maintenance">Maintenance & Power</option>
                  <option value="Utilities">Utilities & Paint Kitchen</option>
                  <option value="Dispatch">Dispatch & Shipping</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Department</label>
                <input
                  type="text"
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white text-xs focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Exact Location / Station</label>
                <input
                  type="text"
                  value={exactLocation}
                  onChange={(e) => setExactLocation(e.target.value)}
                  placeholder="e.g. Line 1 Station 12 Drive Bay"
                  className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white text-xs focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>

            {/* Category & Risk Level */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Hazard Category *</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as HazardCategory)}
                  className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white text-xs focus:outline-none focus:border-amber-500"
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Risk Level Rating *</label>
                <div className="grid grid-cols-4 gap-1.5">
                  {(['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'] as RiskLevel[]).map((lvl) => {
                    const isSelected = riskLevel === lvl;
                    const colors = {
                      LOW: 'bg-emerald-500/20 border-emerald-500/50 text-emerald-300',
                      MEDIUM: 'bg-amber-500/20 border-amber-500/50 text-amber-300',
                      HIGH: 'bg-orange-500/20 border-orange-500/50 text-orange-300',
                      CRITICAL: 'bg-red-500/30 border-red-500/60 text-red-300 animate-pulse',
                    };
                    return (
                      <button
                        type="button"
                        key={lvl}
                        onClick={() => setRiskLevel(lvl)}
                        className={`py-1.5 px-2 rounded text-xs font-bold border transition-all ${
                          isSelected ? `${colors[lvl]} ring-2 ring-white/20` : 'bg-slate-800 border-slate-700 text-slate-400'
                        }`}
                      >
                        {lvl}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">
                Detailed Hazard Observation *
              </label>
              <textarea
                required
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe what you observed, what equipment was involved, and why it poses a safety risk..."
                className="w-full px-3.5 py-2.5 rounded-lg bg-slate-800 border border-slate-700 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-amber-500"
              />
            </div>

            {!quickMode && (
              <>
                {/* Potential Consequence & Existing Control */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-1">Potential Consequence</label>
                    <input
                      type="text"
                      value={potentialConsequence}
                      onChange={(e) => setPotentialConsequence(e.target.value)}
                      placeholder="e.g. Entanglement, cut, slip, or crush injury"
                      className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white text-xs focus:outline-none focus:border-amber-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-1">Existing Controls (if any)</label>
                    <input
                      type="text"
                      value={existingControl}
                      onChange={(e) => setExistingControl(e.target.value)}
                      placeholder="e.g. Emergency stop cord, signage"
                      className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white text-xs focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>

                {/* Immediate Action Taken */}
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">
                    Immediate Action Taken on the Spot
                  </label>
                  <input
                    type="text"
                    value={immediateActionTaken}
                    onChange={(e) => setImmediateActionTaken(e.target.value)}
                    placeholder="e.g. Flagged hazard zone with yellow tape, alerted line supervisor"
                    className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white text-xs focus:outline-none focus:border-amber-500"
                  />
                </div>
              </>
            )}

            {/* Photo / Video Upload simulation */}
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">
                Photo / Evidence Attachment (Optional)
              </label>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleSimulatePhoto}
                  className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs text-slate-300 transition-colors"
                >
                  <Camera className="w-4 h-4 text-amber-400" />
                  <span>{photoPreview ? 'Change Photo' : 'Capture / Upload Photo'}</span>
                </button>
                {photoPreview && (
                  <div className="flex items-center gap-2 bg-slate-800/80 px-2.5 py-1 rounded-md border border-slate-700 text-xs text-emerald-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Photo Attached</span>
                    <button
                      type="button"
                      onClick={() => setPhotoPreview(null)}
                      className="text-slate-400 hover:text-white ml-1"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Reporter info & Anonymous checkbox */}
            <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
              <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isAnonymous}
                  onChange={(e) => setIsAnonymous(e.target.checked)}
                  className="rounded bg-slate-800 border-slate-700 text-amber-500 focus:ring-0"
                />
                <span>Submit as Anonymous Observation</span>
              </label>

              <div className="text-xs text-slate-400">
                Reporter: <span className="text-slate-200 font-semibold">{isAnonymous ? 'Anonymous' : currentUser.name}</span>
              </div>
            </div>

            {/* Footer Buttons */}
            <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
              <button
                type="button"
                onClick={handleResetAndClose}
                className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-slate-950 font-black text-xs tracking-wider uppercase transition-all shadow-lg shadow-amber-500/20"
              >
                SUBMIT SAFETY REPORT
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
