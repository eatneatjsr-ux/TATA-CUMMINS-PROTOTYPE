import React, { useState } from 'react';
import { useSafetyData } from '../context/SafetyDataContext';
import {
  Siren,
  X,
  Phone,
  AlertTriangle,
  Flame,
  HeartPulse,
  Droplets,
  Zap,
  Wind,
  Navigation,
  CheckCircle2,
  XCircle,
  ShieldAlert,
} from 'lucide-react';

interface EmergencyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type EmergencyCategory = 'FIRE' | 'MEDICAL' | 'CHEMICAL' | 'ELECTRICAL' | 'GAS_LEAK' | 'EVACUATION';

export const EmergencyModal: React.FC<EmergencyModalProps> = ({ isOpen, onClose }) => {
  const { emergencyContacts } = useSafetyData();
  const [activeCategory, setActiveCategory] = useState<EmergencyCategory>('FIRE');

  if (!isOpen) return null;

  const emergencyGuides: Record<
    EmergencyCategory,
    {
      title: string;
      icon: any;
      doList: string[];
      dontList: string[];
      primaryAction: string;
      evacuationZone: string;
    }
  > = {
    FIRE: {
      title: 'INDUSTRIAL FIRE EMERGENCY',
      icon: Flame,
      primaryAction: 'Actuate nearest manual pull station. If small, use PASS extinguisher. If spreading, evacuate immediately.',
      evacuationZone: 'Assembly Point Alpha (Main Gate Lawn)',
      doList: [
        'Sound the alarm immediately via the nearest fire call point.',
        'De-energize main equipment if safe to do so before exiting.',
        'Evacuate via marked emergency fire escape routes; close doors behind you to compartmentalize smoke.',
        'Assemble at designated Assembly Point and report to your Sector Fire Warden.',
      ],
      dontList: [
        'DO NOT use passenger or freight elevators during a fire evacuation.',
        'DO NOT re-enter the facility until the All-Clear is sounded by the Site Incident Commander.',
        'DO NOT fight a fire that is taller than yourself or blocking your escape route.',
      ],
    },
    MEDICAL: {
      title: 'MEDICAL TRAUMA & OCCUPATIONAL HEALTH',
      icon: HeartPulse,
      primaryAction: 'Call Occupational Health Centre (OHC) speed dial and request Emergency First Aid Responder.',
      evacuationZone: 'Medical Triage Bay — Gate 2 OHC',
      doList: [
        'Ensure the scene is safe from electrical, mechanical, or chemical hazards before approaching the victim.',
        'Send a designated runner to guide the ambulance to the exact shop floor bay.',
        'Administer basic bleeding compression or automated external defibrillator (AED) if trained.',
        'Stay with the injured worker and provide continuous verbal reassurance.',
      ],
      dontList: [
        'DO NOT move a victim with suspected spinal or neck injury unless in immediate fire danger.',
        'DO NOT give liquids or food to an unconscious or heavily injured person.',
        'DO NOT remove impaled objects from wounds on the shop floor.',
      ],
    },
    CHEMICAL: {
      title: 'HAZMAT & CHEMICAL SPILL RESPONSE',
      icon: Droplets,
      primaryAction: 'Isolate spill perimeter. Consult chemical SDS. Deploy spill containment bund kit.',
      evacuationZone: 'Upwind Evacuation Zone Charlie',
      doList: [
        'Evacuate all non-essential personnel upwind of chemical vapors.',
        'Don appropriate chemical-resistant suit, nitrile gloves, and full-face respirator.',
        'Surround drain inlets with absorbent booms to prevent environmental contamination.',
        'Use eyewash or safety shower continuously for 15 minutes in case of skin or eye splash.',
      ],
      dontList: [
        'DO NOT wash chemical spills into plant storm sewers or drainage trenches.',
        'DO NOT enter vapor cloud without self-contained breathing apparatus (SCBA).',
      ],
    },
    ELECTRICAL: {
      title: 'HIGH VOLTAGE ARC & SHOCK INCIDENT',
      icon: Zap,
      primaryAction: 'De-energize circuit at remote upstream breaker. Do not touch victim while in contact with live wire.',
      evacuationZone: 'Electrical Substation Perimeter',
      doList: [
        'Isolate primary 415V/11kV breaker immediately from the external trip switch.',
        'Use an insulated non-conductive rescue hook to separate victim from live conductor if breaker inaccessible.',
        'Check breathing and begin CPR / AED immediately once circuit is de-energized.',
      ],
      dontList: [
        'DO NOT touch the victim with bare hands while current is live.',
        'DO NOT throw water on energized electrical equipment.',
      ],
    },
    GAS_LEAK: {
      title: 'COMPRESSED GAS / VAPOR RELEASE',
      icon: Wind,
      primaryAction: 'Shut off central manifold isolation valve. Extinguish all open flames and hot work.',
      evacuationZone: 'Assembly Point Bravo (North Open Yard)',
      doList: [
        'Activate emergency gas shut-off valve located on exterior pipeline manifold.',
        'Immediately suspend all hot work, grinding, and welding within 50-meter radius.',
        'Evacuate crosswind and upwind of the leak trajectory.',
      ],
      dontList: [
        'DO NOT operate standard electrical light switches or phones in combustible vapor zone.',
        'DO NOT start motor vehicles or forklifts near gas plume.',
      ],
    },
    EVACUATION: {
      title: 'FULL PLANT EVACUATION PROTOCOL',
      icon: Navigation,
      primaryAction: 'Proceed calmly to designated sector muster point. Await roll call confirmation.',
      evacuationZone: 'Designated Sector Muster Points 1, 2, 3, 4',
      doList: [
        'Stop work, engage equipment emergency stop, and proceed along illuminated emergency exit arrows.',
        'Assist visitors, contractors, and individuals with mobility requirements.',
        'Remain at the assembly muster point for biometric/verbal head count.',
      ],
      dontList: [
        'DO NOT stop to collect personal belongings or vehicle keys.',
        'DO NOT return to locker rooms or offices.',
      ],
    },
  };

  const currentGuide = emergencyGuides[activeCategory];
  const Icon = currentGuide.icon;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md overflow-y-auto animate-in fade-in duration-150">
      <div className="bg-[#12080a] border-2 border-red-600 rounded-2xl max-w-4xl w-full p-6 shadow-2xl relative my-6 text-slate-100 max-h-[92vh] flex flex-col">
        {/* Header with flashing emergency siren */}
        <div className="flex items-center justify-between pb-4 border-b border-red-900/60 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-red-600 text-white flex items-center justify-center shadow-lg shadow-red-600/40 animate-pulse">
              <Siren className="w-7 h-7" />
            </div>
            <div>
              <div className="text-xs font-mono text-red-400 font-bold uppercase tracking-wider flex items-center gap-2">
                <span>CRITICAL INDUSTRIAL SAFETY RESPONSE</span>
                <span className="text-[10px] px-2 py-0.2 rounded bg-red-950 text-red-300 border border-red-800">
                  RED PROTOCOL
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                SAFETY360 EMERGENCY COMMAND
              </h2>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Prototype notice banner */}
        <div className="bg-red-950/40 border border-red-500/30 p-2.5 rounded-xl my-3 text-xs text-red-200 flex items-center justify-between">
          <span>
            <strong>PROTOTYPE CONFIGURATION NOTICE:</strong> Emergency numbers shown below are prototype placeholders. Configure site-approved emergency contacts for actual plant operations.
          </span>
        </div>

        {/* Category Selector Tabs */}
        <div className="flex flex-wrap gap-2 pb-2 shrink-0">
          {(
            [
              { key: 'FIRE', label: 'Fire Emergency', icon: Flame },
              { key: 'MEDICAL', label: 'Medical / Trauma', icon: HeartPulse },
              { key: 'CHEMICAL', label: 'Chemical Spill', icon: Droplets },
              { key: 'ELECTRICAL', label: 'Electrical Shock', icon: Zap },
              { key: 'GAS_LEAK', label: 'Gas / Vapor Leak', icon: Wind },
              { key: 'EVACUATION', label: 'Plant Evacuation', icon: Navigation },
            ] as const
          ).map((tab) => {
            const TabIcon = tab.icon;
            const isSelected = activeCategory === tab.key;
            return (
              <button
                key={tab.key}
                onClick={() => setActiveCategory(tab.key)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold transition-all ${
                  isSelected
                    ? 'bg-red-600 text-white shadow-lg shadow-red-600/30 border border-red-400'
                    : 'bg-slate-900/80 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800'
                }`}
              >
                <TabIcon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Main Content Area */}
        <div className="flex-1 overflow-y-auto space-y-4 pr-1 mt-2 custom-scrollbar">
          {/* Primary Action Box */}
          <div className="p-4 rounded-xl bg-gradient-to-r from-red-950/80 to-slate-900 border border-red-500/40 flex items-start gap-3">
            <Icon className="w-6 h-6 text-red-400 shrink-0 mt-0.5" />
            <div>
              <div className="text-xs font-mono font-bold text-red-400 uppercase tracking-wider">
                PRIMARY IMMEDIATE DIRECTIVE
              </div>
              <div className="text-base font-bold text-white mt-0.5">{currentGuide.primaryAction}</div>
              <div className="text-xs text-amber-300 font-mono mt-1">
                Designated Evacuation Target: <strong>{currentGuide.evacuationZone}</strong>
              </div>
            </div>
          </div>

          {/* Do / Don't Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* What to do */}
            <div className="p-4 rounded-xl bg-slate-900/70 border border-emerald-500/30">
              <div className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5 mb-2.5 font-mono">
                <CheckCircle2 className="w-4 h-4" />
                <span>WHAT TO DO (MANDATORY ACTIONS)</span>
              </div>
              <ul className="space-y-2 text-xs text-slate-200">
                {currentGuide.doList.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-emerald-400 font-bold">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* What NOT to do */}
            <div className="p-4 rounded-xl bg-slate-900/70 border border-red-500/30">
              <div className="text-xs font-bold text-red-400 uppercase tracking-wider flex items-center gap-1.5 mb-2.5 font-mono">
                <XCircle className="w-4 h-4" />
                <span>WHAT NOT TO DO (PROHIBITED ACTIONS)</span>
              </div>
              <ul className="space-y-2 text-xs text-slate-200">
                {currentGuide.dontList.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-red-400 font-bold">✕</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Emergency Contacts List */}
          <div className="mt-4 pt-4 border-t border-slate-800">
            <div className="text-xs font-bold text-slate-300 uppercase tracking-wider font-mono mb-3 flex items-center gap-2">
              <Phone className="w-4 h-4 text-amber-400" />
              <span>Plant Emergency Response Directory (Site-Approved Contacts)</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {emergencyContacts.map((contact) => (
                <div
                  key={contact.id}
                  className={`p-3 rounded-xl border flex items-center justify-between ${
                    contact.isSiteEmergencyLead
                      ? 'bg-red-950/40 border-red-500/40 text-red-100'
                      : 'bg-slate-900/80 border-slate-800 text-slate-200'
                  }`}
                >
                  <div>
                    <div className="text-xs font-bold text-white">{contact.roleTitle}</div>
                    <div className="text-[11px] text-slate-400">{contact.contactName} • {contact.location}</div>
                  </div>
                  <div className="text-right font-mono">
                    <div className="text-xs font-bold text-amber-400">{contact.phoneNumber}</div>
                    {contact.alternateNumber && (
                      <div className="text-[10px] text-slate-400">{contact.alternateNumber}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-red-900/60 shrink-0 mt-4">
          <div className="text-[11px] text-slate-400 font-mono">
            Location: Jamshedpur Facility Prototype Grid
          </div>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs transition-colors"
          >
            Dismiss Emergency Window
          </button>
        </div>
      </div>
    </div>
  );
};
