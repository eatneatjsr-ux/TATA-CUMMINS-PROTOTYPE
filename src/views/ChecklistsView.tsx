import React, { useState } from 'react';
import { useSafetyData } from '../context/SafetyDataContext';
import { useAuth } from '../context/AuthContext';
import { CHECKLIST_TEMPLATES } from '../mockData';
import { ChecklistTemplate } from '../types';
import {
  ListChecks,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Send,
  Play,
  RotateCcw,
  CheckSquare,
} from 'lucide-react';

export const ChecklistsView: React.FC = () => {
  const { recordChecklistSubmission, checklistSubmissions } = useSafetyData();
  const { currentUser } = useAuth();

  const [activeTemplate, setActiveTemplate] = useState<ChecklistTemplate | null>(CHECKLIST_TEMPLATES[0]);
  const [responses, setResponses] = useState<{ [qId: string]: 'PASS' | 'FAIL' | 'NA' }>({
    'chk-1': 'PASS',
    'chk-2': 'PASS',
    'chk-3': 'PASS',
    'chk-4': 'PASS',
    'chk-5': 'PASS',
  });
  const [workArea, setWorkArea] = useState('Assembly Line 1 - Bay 3');
  const [equipmentId, setEquipmentId] = useState('FL-2024-04');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSelectTemplate = (tpl: ChecklistTemplate) => {
    setActiveTemplate(tpl);
    const initial: { [qId: string]: 'PASS' | 'FAIL' | 'NA' } = {};
    tpl.items.forEach((item) => {
      initial[item.id] = 'PASS';
    });
    setResponses(initial);
    setIsSubmitted(false);
  };

  const handleResponseChange = (qId: string, val: 'PASS' | 'FAIL' | 'NA') => {
    setResponses((prev) => ({ ...prev, [qId]: val }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeTemplate) return;

    const formattedResponses = activeTemplate.items.map((item) => ({
      questionId: item.id,
      question: item.question,
      status: responses[item.id] || 'PASS',
    }));

    const failedCount = formattedResponses.filter((r) => r.status === 'FAIL').length;

    recordChecklistSubmission({
      templateId: activeTemplate.id,
      templateTitle: activeTemplate.title,
      submittedBy: `${currentUser.name} (${currentUser.employeeId})`,
      department: activeTemplate.department,
      workArea,
      equipmentId: equipmentId || undefined,
      responses: formattedResponses,
      failedItemsCount: failedCount,
    });

    setIsSubmitted(true);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/80 border border-slate-800 p-4 rounded-2xl">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider">
              DIGITAL PRE-SHIFT & EQUIPMENT VERIFICATIONS
            </span>
            <span className="text-[10px] px-2 py-0.2 rounded bg-slate-800 text-slate-400 font-mono border border-slate-700">
              AUTO-CAPA TRIGGER
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight mt-1">
            Pre-Task & Equipment Safety Checklists
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Conduct daily pre-shift inspections. Any safety failure automatically triggers a corrective action ticket.
          </p>
        </div>
      </div>

      {/* Template Selector Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {CHECKLIST_TEMPLATES.map((tpl) => {
          const isSelected = activeTemplate?.id === tpl.id;
          return (
            <div
              key={tpl.id}
              onClick={() => handleSelectTemplate(tpl)}
              className={`p-4 rounded-xl border cursor-pointer transition-all ${
                isSelected
                  ? 'bg-cyan-950/40 border-cyan-500 text-white shadow-lg shadow-cyan-950/30'
                  : 'bg-slate-900/80 border-slate-800 text-slate-300 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono uppercase text-cyan-400 font-bold">{tpl.frequency}</span>
                <span className="text-[10px] text-slate-500 font-mono">{tpl.items.length} Checks</span>
              </div>
              <h3 className="font-bold text-sm text-white mt-1">{tpl.title}</h3>
              <p className="text-xs text-slate-400 mt-1">{tpl.description}</p>
            </div>
          );
        })}
      </div>

      {/* Active Checklist Form */}
      {activeTemplate && (
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-800 gap-2">
            <div>
              <span className="text-xs font-mono text-cyan-400 font-bold">ACTIVE INSPECTION CHECKLIST:</span>
              <h3 className="text-lg font-bold text-white mt-0.5">{activeTemplate.title}</h3>
            </div>
            <div className="text-xs font-mono text-slate-400">
              Inspector: <strong className="text-white">{currentUser.name}</strong> ({currentUser.role})
            </div>
          </div>

          {isSubmitted ? (
            <div className="py-8 text-center space-y-3">
              <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/40">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h4 className="text-xl font-bold text-white">Checklist Submitted Successfully</h4>
              <p className="text-xs text-slate-400 max-w-md mx-auto">
                Inspection results have been committed to the plant audit database. Any non-compliant items have generated automated corrective actions.
              </p>
              <button
                onClick={() => setIsSubmitted(false)}
                className="mt-2 px-5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold"
              >
                Perform Another Inspection
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block text-slate-400 font-semibold mb-1">Work Area / Line Bay *</label>
                  <input
                    type="text"
                    required
                    value={workArea}
                    onChange={(e) => setWorkArea(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white text-xs focus:outline-none focus:border-cyan-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 font-semibold mb-1">Equipment ID / Serial (if applicable)</label>
                  <input
                    type="text"
                    value={equipmentId}
                    onChange={(e) => setEquipmentId(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white text-xs focus:outline-none focus:border-cyan-500"
                  />
                </div>
              </div>

              {/* Questions List */}
              <div className="space-y-3">
                <div className="text-xs font-mono font-bold text-slate-400 uppercase">INSPECTION CHECKPOINTS:</div>
                {activeTemplate.items.map((item, idx) => {
                  const currentVal = responses[item.id] || 'PASS';
                  return (
                    <div
                      key={item.id}
                      className={`p-3.5 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                        currentVal === 'FAIL'
                          ? 'bg-red-950/30 border-red-500/50'
                          : 'bg-slate-800/40 border-slate-800'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <span className="text-xs font-mono text-cyan-400 font-bold mt-0.5">{idx + 1}.</span>
                        <div>
                          <div className="text-xs font-bold text-white">{item.question}</div>
                          {item.critical && (
                            <span className="text-[10px] px-1.5 py-0.2 rounded bg-red-950 text-red-300 border border-red-800 font-mono mt-1 inline-block">
                              CRITICAL CONTROL
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0 self-end sm:self-center">
                        {(['PASS', 'FAIL', 'NA'] as const).map((opt) => (
                          <button
                            type="button"
                            key={opt}
                            onClick={() => handleResponseChange(item.id, opt)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all ${
                              currentVal === opt
                                ? opt === 'PASS'
                                  ? 'bg-emerald-600 text-white'
                                  : opt === 'FAIL'
                                  ? 'bg-red-600 text-white animate-pulse'
                                  : 'bg-slate-700 text-slate-200'
                                : 'bg-slate-800 text-slate-400 hover:text-white'
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black text-xs tracking-wider uppercase transition-all shadow-lg shadow-cyan-500/20 flex items-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Pre-Shift Inspection</span>
                </button>
              </div>
            </form>
          )}
        </div>
      )}
    </div>
  );
};
