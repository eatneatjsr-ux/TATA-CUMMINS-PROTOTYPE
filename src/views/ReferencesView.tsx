import React from 'react';
import {
  ShieldAlert,
  BookOpen,
  FileCheck,
  CheckCircle2,
  AlertTriangle,
  Award,
  Layers,
  Globe,
} from 'lucide-react';

export const ReferencesView: React.FC = () => {
  return (
    <div className="space-y-6 animate-in fade-in duration-200 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/80 border border-slate-800 p-4 rounded-2xl">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">
              LEGAL, COMPLIANCE & FRAMEWORK DISCLOSURES
            </span>
            <span className="text-[10px] px-2 py-0.2 rounded bg-slate-800 text-slate-400 font-mono border border-slate-700">
              PROTOTYPE DECLARATION
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight mt-1">
            HSE Reference Framework & Concept Disclaimers
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Architectural citations, international safety standards, and prototype boundary governance.
          </p>
        </div>
      </div>

      {/* Prominent Prototype Disclaimer Box */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-amber-950/40 via-slate-900 to-amber-950/20 border-2 border-amber-500/50 shadow-xl space-y-3">
        <div className="flex items-center gap-3">
          <ShieldAlert className="w-7 h-7 text-amber-400 shrink-0" />
          <h3 className="text-lg font-bold text-white">Independent Conceptual Demonstration Notice</h3>
        </div>

        <div className="space-y-2 text-xs text-slate-300 leading-relaxed">
          <p>
            <strong>SAFETY360</strong> is an independent concept and educational prototype designed to demonstrate modern digital HSE (Health, Safety, and Environment) workforce engagement architectures for heavy industrial manufacturing facilities (such as an engine production plant).
          </p>
          <ul className="list-disc list-inside space-y-1 text-slate-400">
            <li>This is <strong>NOT an official Tata Cummins application</strong> or official website.</li>
            <li>This platform does <strong>NOT contain or use confidential, proprietary, or internal</strong> Tata Cummins records, procedures, employee databases, or production metrics.</li>
            <li>All safety statistics, incident records, emergency phone extensions, employee names, and line assignments in this application are <strong>synthetic demonstration data</strong> created strictly for interface testing and HSE concept modeling.</li>
            <li>The safety philosophies represented herein are derived from <strong>publicly accessible international HSE standards and generic industrial best practices</strong>.</li>
          </ul>
        </div>
      </div>

      {/* Standards & Methodological Citations */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
        <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
          <div className="flex items-center gap-2 text-cyan-400 font-bold font-mono">
            <Globe className="w-4 h-4" />
            <span>ISO 45001:2018 (Occupational Health & Safety)</span>
          </div>
          <p className="text-slate-300 leading-relaxed">
            International management systems standard providing the framework for identifying workplace hazards, managing risks through engineered hierarchy of controls, and driving continuous Plan-Do-Check-Act (PDCA) improvement.
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
          <div className="flex items-center gap-2 text-amber-400 font-bold font-mono">
            <Layers className="w-4 h-4" />
            <span>OSHA 1910 (General Industry Safety Standards)</span>
          </div>
          <p className="text-slate-300 leading-relaxed">
            Regulatory foundations informing Lockout/Tagout (29 CFR 1910.147), Machine Guarding (1910.212), Powered Industrial Trucks (1910.178), and Hazard Communication (1910.1200).
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
          <div className="flex items-center gap-2 text-emerald-400 font-bold font-mono">
            <Award className="w-4 h-4" />
            <span>Behavior-Based Safety (BBS) & Heinrich’s Law</span>
          </div>
          <p className="text-slate-300 leading-relaxed">
            Leading indicator philosophy emphasizing proactive worker observations, unconditional Stop Work authority, and the mathematical relationship between micro-hazards and major industrial occurrences.
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
          <div className="flex items-center gap-2 text-purple-400 font-bold font-mono">
            <BookOpen className="w-4 h-4" />
            <span>5-Why & 6M Ishikawa Root Cause Methodologies</span>
          </div>
          <p className="text-slate-300 leading-relaxed">
            Structured investigative disciplines designed to shift safety thinking from blaming individual operator error to systematically addressing machine design, procedural clarity, and management system barriers.
          </p>
        </div>
      </div>
    </div>
  );
};
