import React, { useState } from 'react';
import { useSafetyData } from '../context/SafetyDataContext';
import { useAuth } from '../context/AuthContext';
import { DEMO_USERS } from '../mockData';
import {
  ShieldCheck,
  RotateCcw,
  Download,
  Users,
  Database,
  CheckCircle2,
  FileText,
  Lock,
} from 'lucide-react';

export const AdminPanelView: React.FC = () => {
  const { hazards, nearMisses, incidents, correctiveActions, resetToSampleData } = useSafetyData();
  const { currentUser, switchUser } = useAuth();
  const [resetSuccess, setResetSuccess] = useState(false);

  const handleReset = () => {
    resetToSampleData();
    setResetSuccess(true);
    setTimeout(() => setResetSuccess(false), 3000);
  };

  const handleExportJSON = () => {
    const data = {
      exportTimestamp: new Date().toISOString(),
      hazards,
      nearMisses,
      incidents,
      correctiveActions,
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `safety360-audit-export-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/80 border border-slate-800 p-4 rounded-2xl">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold text-purple-400 uppercase tracking-wider">
              SYSTEM ADMINISTRATION & GOVERNANCE
            </span>
            <span className="text-[10px] px-2 py-0.2 rounded bg-slate-800 text-slate-400 font-mono border border-slate-700">
              AUDIT READY
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight mt-1">
            Plant Safety Governance & Role Administration
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Manage user permissions, review system audit trail, export compliance databases, or reset demonstration state.
          </p>
        </div>

        <button
          onClick={handleExportJSON}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs tracking-wider uppercase transition-all border border-slate-700 shrink-0"
        >
          <Download className="w-4 h-4 text-cyan-400" />
          <span>Export Compliance Audit Data (JSON)</span>
        </button>
      </div>

      {/* Database State Summary Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 font-mono text-xs">
          <div className="text-slate-400">HAZARD RECORDS</div>
          <div className="text-2xl font-bold text-amber-400 mt-1">{hazards.length}</div>
        </div>
        <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 font-mono text-xs">
          <div className="text-slate-400">NEAR MISSES</div>
          <div className="text-2xl font-bold text-indigo-400 mt-1">{nearMisses.length}</div>
        </div>
        <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 font-mono text-xs">
          <div className="text-slate-400">INCIDENT LOGS</div>
          <div className="text-2xl font-bold text-red-400 mt-1">{incidents.length}</div>
        </div>
        <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 font-mono text-xs">
          <div className="text-slate-400">ACTIVE CAPAS</div>
          <div className="text-2xl font-bold text-cyan-400 mt-1">{correctiveActions.length}</div>
        </div>
      </div>

      {/* Role Management Matrix */}
      <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-white flex items-center gap-2 font-mono">
            <Users className="w-4 h-4 text-purple-400" />
            <span>FACILITY ROLES & ACCESS CONTROL (RBAC)</span>
          </h3>
          <span className="text-xs text-slate-400">Active Persona: <strong className="text-white">{currentUser.name}</strong></span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {DEMO_USERS.map((user) => {
            const isCurrent = currentUser.id === user.id;
            return (
              <div
                key={user.id}
                className={`p-4 rounded-xl border flex flex-col justify-between space-y-3 transition-all ${
                  isCurrent
                    ? 'bg-purple-950/40 border-purple-500 text-white shadow-lg'
                    : 'bg-slate-800/40 border-slate-800 text-slate-300'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white">{user.name}</span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-purple-300 border border-purple-500/30">
                      {user.role}
                    </span>
                  </div>
                  <div className="text-xs text-slate-400 mt-1">{user.title}</div>
                  <div className="text-[11px] text-slate-500 font-mono mt-0.5">{user.department} • {user.employeeId}</div>
                </div>

                <button
                  onClick={() => switchUser(user.id)}
                  disabled={isCurrent}
                  className={`w-full py-1.5 rounded-lg text-xs font-bold transition-all ${
                    isCurrent
                      ? 'bg-purple-600 text-white cursor-default'
                      : 'bg-slate-700 hover:bg-slate-600 text-slate-200'
                  }`}
                >
                  {isCurrent ? 'Current Session' : 'Switch to this User'}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Demo State Reset Box */}
      <div className="p-5 rounded-2xl bg-red-950/20 border border-red-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h4 className="text-sm font-bold text-white flex items-center gap-2">
            <RotateCcw className="w-4 h-4 text-amber-400" />
            <span>Reset Demo Facility Database</span>
          </h4>
          <p className="text-xs text-slate-400 max-w-xl">
            Re-populates the standard baseline scenario for demonstration and test workflows.
          </p>
        </div>

        <button
          onClick={handleReset}
          className="px-5 py-2.5 rounded-xl bg-red-600/80 hover:bg-red-500 text-white font-bold text-xs uppercase tracking-wider transition-colors shrink-0 flex items-center gap-2"
        >
          {resetSuccess ? <CheckCircle2 className="w-4 h-4" /> : <RotateCcw className="w-4 h-4" />}
          <span>{resetSuccess ? 'Database Restored!' : 'Reset Demo Records'}</span>
        </button>
      </div>
    </div>
  );
};
