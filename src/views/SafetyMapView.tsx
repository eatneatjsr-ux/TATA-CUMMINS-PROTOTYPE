import React, { useState } from 'react';
import { useSafetyData } from '../context/SafetyDataContext';
import { HazardReport } from '../types';
import {
  MapPin,
  AlertTriangle,
  Flame,
  ShieldCheck,
  Zap,
  Info,
  Navigation,
  Eye,
} from 'lucide-react';

export const SafetyMapView: React.FC = () => {
  const { hazards } = useSafetyData();
  const [selectedHazard, setSelectedHazard] = useState<HazardReport | null>(null);
  const [filterLayer, setFilterLayer] = useState<'ALL' | 'HAZARDS' | 'EVACUATION'>('ALL');

  // Plant floor zones
  const plantZones = [
    { id: 'zone-1', name: 'Assembly Bay 1', coords: 'top-[15%] left-[10%] w-[38%] h-[35%]', color: 'border-cyan-500/40 bg-cyan-950/20' },
    { id: 'zone-2', name: 'Assembly Bay 2', coords: 'top-[15%] left-[52%] w-[38%] h-[35%]', color: 'border-blue-500/40 bg-blue-950/20' },
    { id: 'zone-3', name: 'Machining & Tooling', coords: 'top-[55%] left-[10%] w-[38%] h-[35%]', color: 'border-purple-500/40 bg-purple-950/20' },
    { id: 'zone-4', name: 'Dyno Testing Cells', coords: 'top-[55%] left-[52%] w-[38%] h-[35%]', color: 'border-amber-500/40 bg-amber-950/20' },
  ];

  // Map pins for hazards
  const mapPins = [
    { top: '25%', left: '22%', hazard: hazards[0] },
    { top: '32%', left: '68%', hazard: hazards[1] },
    { top: '70%', left: '28%', hazard: hazards[2] },
    { top: '65%', left: '75%', hazard: hazards[3] },
  ].filter((p) => p.hazard);

  // Evacuation points
  const musterPoints = [
    { top: '5%', left: '5%', name: 'Assembly Point Alpha (Main Lawn)' },
    { top: '92%', left: '5%', name: 'Assembly Point Bravo (North Yard)' },
    { top: '92%', left: '85%', name: 'Assembly Point Charlie (East Gate)' },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/80 border border-slate-800 p-4 rounded-2xl">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider">
              SPATIAL RISK TELEMETRY & DIGITAL TWIN
            </span>
            <span className="text-[10px] px-2 py-0.2 rounded bg-slate-800 text-slate-400 font-mono border border-slate-700">
              INTERACTIVE 2D FLOOR MAP
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight mt-1">
            Plant Layout Risk Map & Emergency Pathways
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Real-time geospatial visualization of active hazards, high-risk zones, fire stations, and emergency muster points.
          </p>
        </div>

        {/* Layer Filters */}
        <div className="flex gap-2">
          {(['ALL', 'HAZARDS', 'EVACUATION'] as const).map((l) => (
            <button
              key={l}
              onClick={() => setFilterLayer(l)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all ${
                filterLayer === l
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'bg-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              {l}
            </button>
          ))}
        </div>
      </div>

      {/* Map Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* The 2D Floor Plan Canvas (2 cols) */}
        <div className="lg:col-span-2 bg-[#090e17] border-2 border-slate-800 rounded-2xl p-6 relative min-h-[460px] overflow-hidden shadow-2xl">
          {/* Blueprint Grid Lines Background */}
          <div
            className="absolute inset-0 opacity-15 pointer-events-none"
            style={{
              backgroundImage: 'radial-gradient(#38bdf8 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
          />

          {/* Plant Zones */}
          {plantZones.map((z) => (
            <div
              key={z.id}
              className={`absolute rounded-xl border-2 p-3 ${z.coords} ${z.color} flex flex-col justify-between select-none`}
            >
              <div className="text-xs font-mono font-bold text-slate-300 tracking-wider uppercase">
                {z.name}
              </div>
              <div className="text-[10px] text-slate-500 font-mono">Area Monitored • CCTV Active</div>
            </div>
          ))}

          {/* Evacuation Muster Points */}
          {(filterLayer === 'ALL' || filterLayer === 'EVACUATION') &&
            musterPoints.map((mp, idx) => (
              <div
                key={idx}
                style={{ top: mp.top, left: mp.left }}
                className="absolute z-20 flex items-center gap-1.5 bg-emerald-950/90 border border-emerald-500/60 px-2 py-1 rounded-md text-[10px] font-mono text-emerald-300 shadow-lg"
              >
                <Navigation className="w-3 h-3 text-emerald-400" />
                <span>{mp.name}</span>
              </div>
            ))}

          {/* Hazard Pins */}
          {(filterLayer === 'ALL' || filterLayer === 'HAZARDS') &&
            mapPins.map((pin, idx) => {
              const isCrit = pin.hazard?.riskLevel === 'CRITICAL' || pin.hazard?.riskLevel === 'HIGH';
              const isSelected = selectedHazard?.id === pin.hazard?.id;
              return (
                <div
                  key={idx}
                  style={{ top: pin.top, left: pin.left }}
                  onClick={() => setSelectedHazard(pin.hazard!)}
                  className={`absolute z-30 transform -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all hover:scale-125 ${
                    isSelected ? 'scale-125' : ''
                  }`}
                >
                  <div
                    className={`p-2 rounded-full border-2 shadow-xl flex items-center justify-center ${
                      isCrit
                        ? 'bg-red-600 border-red-300 text-white animate-bounce'
                        : 'bg-amber-500 border-amber-200 text-slate-950'
                    }`}
                  >
                    <AlertTriangle className="w-4 h-4" />
                  </div>
                  <div className="text-[9px] font-mono font-bold text-white bg-slate-950/80 px-1 rounded mt-0.5 whitespace-nowrap shadow">
                    {pin.hazard?.id}
                  </div>
                </div>
              );
            })}
        </div>

        {/* Right: Selected Hazard / Zone Inspector (1 col) */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-800">
            <Info className="w-4 h-4 text-cyan-400" />
            <h3 className="text-sm font-bold text-white uppercase font-mono">Telemetry Inspector</h3>
          </div>

          {selectedHazard ? (
            <div className="space-y-3 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-cyan-400">{selectedHazard.id}</span>
                <span
                  className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border ${
                    selectedHazard.riskLevel === 'CRITICAL'
                      ? 'bg-red-950 text-red-300 border-red-800'
                      : 'bg-amber-950 text-amber-300 border-amber-800'
                  }`}
                >
                  {selectedHazard.riskLevel} RISK
                </span>
              </div>

              <div>
                <h4 className="font-bold text-white text-sm">{selectedHazard.title}</h4>
                <p className="text-slate-400 mt-1">{selectedHazard.description}</p>
              </div>

              <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-700 space-y-1 font-mono text-[11px]">
                <div>Location: <strong className="text-white">{selectedHazard.location}</strong></div>
                <div>Category: <strong className="text-cyan-300">{selectedHazard.category}</strong></div>
                <div>Reporter: <span className="text-slate-300">{selectedHazard.reportedBy}</span></div>
                <div>Status: <strong className="text-amber-400">{selectedHazard.status}</strong></div>
              </div>

              <button
                onClick={() => setSelectedHazard(null)}
                className="w-full py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold"
              >
                Clear Selection
              </button>
            </div>
          ) : (
            <div className="py-12 text-center text-slate-500 text-xs space-y-2">
              <MapPin className="w-8 h-8 text-slate-600 mx-auto" />
              <p>Click any hazard pin on the 2D floor layout to inspect real-time risk details.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
