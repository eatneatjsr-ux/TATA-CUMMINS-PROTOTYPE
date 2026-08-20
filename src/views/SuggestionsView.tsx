import React, { useState } from 'react';
import { useSafetyData } from '../context/SafetyDataContext';
import { useAuth } from '../context/AuthContext';
import { SafetyKaizen } from '../types';
import {
  Lightbulb,
  ThumbsUp,
  Award,
  Plus,
  CheckCircle2,
  Sparkles,
  ArrowRight,
} from 'lucide-react';

export const SuggestionsView: React.FC = () => {
  const { suggestions, addSuggestion, voteSuggestion } = useSafetyData();
  const { currentUser } = useAuth();

  const [showModal, setShowModal] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [department, setDepartment] = useState('Engine Assembly');
  const [expectedBenefit, setExpectedBenefit] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description) return;

    addSuggestion({
      title,
      description,
      department,
      expectedBenefit: expectedBenefit || 'Eliminates repetitive strain & enhances line ergonomics.',
      submittedBy: `${currentUser.name} (${currentUser.employeeId})`,
      status: 'SUBMITTED',
    });

    setShowModal(false);
    setTitle('');
    setDescription('');
    setExpectedBenefit('');
  };

  const getStatusColor = (st: SafetyKaizen['status']) => {
    switch (st) {
      case 'IMPLEMENTED':
        return 'bg-emerald-950 text-emerald-300 border-emerald-500/40';
      case 'APPROVED_FOR_TRIAL':
        return 'bg-cyan-950 text-cyan-300 border-cyan-500/40';
      case 'UNDER_EVALUATION':
        return 'bg-amber-950 text-amber-300 border-amber-500/40';
      case 'SUBMITTED':
      default:
        return 'bg-slate-800 text-slate-400 border-slate-700';
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/80 border border-slate-800 p-4 rounded-2xl">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">
              CONTINUOUS IMPROVEMENT (SAFETY KAIZEN)
            </span>
            <span className="text-[10px] px-2 py-0.2 rounded bg-slate-800 text-slate-400 font-mono border border-slate-700">
              WORKFORCE INNOVATION
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight mt-1">
            Safety Kaizen Ideas & Suggestions Board
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Empowering every operator and technician to propose ergonomic, mechanical, and procedural safety improvements.
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-400 hover:to-yellow-500 text-slate-950 font-black text-xs tracking-wider uppercase transition-all shadow-md shadow-amber-500/20 shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>+ Submit Safety Kaizen</span>
        </button>
      </div>

      {/* Add Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-4 text-slate-100">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-amber-400" />
                <h3 className="text-base font-bold text-white">Propose Safety Kaizen Idea</h3>
              </div>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-white">✕</button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-400 font-semibold mb-1">Kaizen Title *</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Counterbalanced tool balancer at station 4..."
                  className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-slate-400 font-semibold mb-1">Department / Process Area</label>
                <input
                  type="text"
                  required
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white"
                />
              </div>

              <div>
                <label className="block text-slate-400 font-semibold mb-1">Detailed Suggestion & Problem Solved *</label>
                <textarea
                  required
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe the current risk and your proposed modification or tool..."
                  className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-slate-400 font-semibold mb-1">Expected HSE & Ergonomic Benefit</label>
                <input
                  type="text"
                  value={expectedBenefit}
                  onChange={(e) => setExpectedBenefit(e.target.value)}
                  placeholder="e.g. Eliminates wrist strain and reduces tool drop hazard"
                  className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 rounded-lg bg-slate-800 text-slate-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold"
                >
                  Submit Kaizen Idea
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Kaizen Stream */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {suggestions.map((kz) => (
          <div
            key={kz.id}
            className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 flex flex-col justify-between space-y-4 shadow-xl"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-amber-400">{kz.id}</span>
                <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border ${getStatusColor(kz.status)}`}>
                  {kz.status.replace('_', ' ')}
                </span>
              </div>

              <h3 className="font-bold text-sm text-white">{kz.title}</h3>
              <p className="text-xs text-slate-300 leading-relaxed">{kz.description}</p>

              <div className="p-2.5 rounded-xl bg-slate-800/50 border border-slate-800 text-xs text-slate-400">
                <strong className="text-amber-300">Expected Impact:</strong> {kz.expectedBenefit}
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-slate-800 text-xs font-mono">
              <span className="text-slate-500">By: {kz.submittedBy}</span>

              <button
                onClick={() => voteSuggestion(kz.id)}
                className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-cyan-400 font-bold border border-slate-700 transition-colors"
              >
                <ThumbsUp className="w-3.5 h-3.5" />
                <span>{kz.upvotes} Upvotes</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
