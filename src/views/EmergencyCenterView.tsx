import React, { useState } from 'react';
import { useSafetyData } from '../context/SafetyDataContext';
import {
  Siren,
  Phone,
  Flame,
  HeartPulse,
  Droplets,
  Zap,
  Wind,
  Navigation,
  ShieldAlert,
  AlertTriangle,
} from 'lucide-react';

export const EmergencyCenterView: React.FC = () => {
  const { emergencyContacts } = useSafetyData();
  const [activeTab, setActiveTab] = useState<'CONTACTS' | 'PROTOCOLS' | 'EVACUATION'>('CONTACTS');

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Header */}
      <div className="p-6 rounded-2xl bg-gradient-to-br from-red-950 via-[#180e12] to-[#12080a] border-2 border-red-600/60 shadow-2xl">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-2xl bg-red-600 text-white flex items-center justify-center shadow-lg shadow-red-600/40 animate-pulse shrink-0">
              <Siren className="w-8 h-8" />
            </div>
            <div>
              <div className="text-xs font-mono text-red-400 font-bold uppercase tracking-wider">
                CRITICAL INDUSTRIAL HSE RESPONSE
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                Emergency Command & Incident Protocols
              </h2>
              <p className="text-xs text-red-200 mt-1 max-w-xl">
                Immediate response action guides, plant evacuation instructions, and site emergency contacts directory.
              </p>
            </div>
          </div>

          <div className="bg-red-950/80 border border-red-500/40 px-4 py-3 rounded-xl text-right font-mono shrink-0">
            <div className="text-[10px] text-red-300 uppercase">INTERNAL EMERGENCY HOTLINE</div>
            <div className="text-2xl font-black text-white tracking-wider">SPEED DIAL 108 / 100</div>
          </div>
        </div>
      </div>

      {/* Prototype notice */}
      <div className="bg-slate-900/80 border border-slate-800 p-3 rounded-xl text-xs text-slate-400 font-mono">
        <strong>CONFIGURATION NOTICE:</strong> Numbers and names displayed below are prototype placeholders. Always refer to site-approved Emergency Response Plan (ERP) contact boards in physical plant facilities.
      </div>

      {/* Selector Tabs */}
      <div className="flex gap-2 border-b border-slate-800 pb-3">
        {[
          { key: 'CONTACTS', label: 'Emergency Contact Directory' },
          { key: 'PROTOCOLS', label: 'Critical Response Protocols' },
          { key: 'EVACUATION', label: 'Plant Evacuation & Muster Points' },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key as any)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === tab.key
                ? 'bg-red-600 text-white shadow-lg shadow-red-600/30'
                : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Contacts View */}
      {activeTab === 'CONTACTS' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {emergencyContacts.map((c) => (
            <div
              key={c.id}
              className={`p-4 rounded-xl border flex flex-col justify-between ${
                c.isSiteEmergencyLead
                  ? 'bg-red-950/40 border-red-500/50 text-red-100 shadow-md'
                  : 'bg-slate-900/80 border-slate-800 text-slate-200'
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white">{c.roleTitle}</span>
                  {c.isSiteEmergencyLead && (
                    <span className="text-[9px] px-1.5 py-0.2 rounded bg-red-600 text-white font-mono font-bold">
                      INCIDENT COMMAND
                    </span>
                  )}
                </div>
                <div className="text-xs text-slate-400 mt-1">{c.contactName}</div>
                <div className="text-[11px] text-slate-500 font-mono">{c.location}</div>
              </div>

              <div className="pt-3 mt-3 border-t border-slate-800/80 flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-amber-400 font-mono font-bold text-xs">
                  <Phone className="w-3.5 h-3.5" />
                  <span>{c.phoneNumber}</span>
                </div>
                {c.alternateNumber && (
                  <span className="text-[10px] text-slate-500 font-mono">{c.alternateNumber}</span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Protocols View */}
      {activeTab === 'PROTOCOLS' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          {[
            {
              title: 'Fire Emergency & Smoke Protocol',
              icon: Flame,
              steps: [
                'Actuate nearest Manual Call Point (MCP).',
                'If fire is incipient (waste bin size), deploy nearest dry chemical powder (DCP) or CO2 extinguisher using PASS.',
                'If fire is beyond incipient stage, immediately initiate full line evacuation.',
                'Do not re-enter facility for any reason until Incident Commander signals All-Clear.',
              ],
            },
            {
              title: 'Medical Trauma & Severe Bleeding',
              icon: HeartPulse,
              steps: [
                'Ensure scene safety before approaching victim.',
                'Direct-dial OHC and request First Aid Responder + Ambulance.',
                'Apply direct pressure to bleeding wound with sterile dressing.',
                'If AED is required, follow automated voice prompts on unit.',
              ],
            },
            {
              title: 'Chemical Spill & Hazmat Containment',
              icon: Droplets,
              steps: [
                'Evacuate personnel upwind from vapor plume.',
                'Consult chemical Safety Data Sheet (SDS) for PPE and neutralizer.',
                'Deploy absorbent booms around drains to prevent environmental release.',
                'Report quantity spilled to Environmental Officer.',
              ],
            },
            {
              title: 'High Voltage Arc & Shock',
              icon: Zap,
              steps: [
                'Isolate 415V/11kV power breaker immediately.',
                'Do not touch victim with bare hands while conductor is live; use fiberglass rescue hook.',
                'Check vital signs and commence CPR / AED once de-energized.',
              ],
            },
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-red-950/60 border border-red-500/40 flex items-center justify-center text-red-400">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-sm text-white">{item.title}</h3>
                </div>

                <ul className="space-y-2 text-slate-300">
                  {item.steps.map((st, sIdx) => (
                    <li key={sIdx} className="flex items-start gap-2">
                      <span className="text-red-400 font-bold font-mono">{sIdx + 1}.</span>
                      <span>{st}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      )}

      {/* Evacuation View */}
      {activeTab === 'EVACUATION' && (
        <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4">
          <div className="flex items-center gap-2">
            <Navigation className="w-5 h-5 text-emerald-400" />
            <h3 className="text-base font-bold text-white">Facility Evacuation & Muster Point Registry</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="p-4 rounded-xl bg-slate-800/40 border border-slate-800 space-y-1">
              <div className="font-bold text-emerald-400 font-mono">ASSEMBLY POINT ALPHA</div>
              <div className="text-white font-semibold">Main Gate Front Lawn</div>
              <div className="text-slate-400 text-[11px]">Servicing: Assembly Line 1 & 2, Quality Lab, Admin Building</div>
            </div>

            <div className="p-4 rounded-xl bg-slate-800/40 border border-slate-800 space-y-1">
              <div className="font-bold text-emerald-400 font-mono">ASSEMBLY POINT BRAVO</div>
              <div className="text-white font-semibold">North Open Storage Yard</div>
              <div className="text-slate-400 text-[11px]">Servicing: Dyno Test Cells, Machine Shop, Utilities</div>
            </div>

            <div className="p-4 rounded-xl bg-slate-800/40 border border-slate-800 space-y-1">
              <div className="font-bold text-emerald-400 font-mono">ASSEMBLY POINT CHARLIE</div>
              <div className="text-white font-semibold">East Logistics & Dispatch Gate</div>
              <div className="text-slate-400 text-[11px]">Servicing: Warehouse, Shipping Dock, Paint Kitchen</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
