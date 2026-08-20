import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useSafetyData } from '../context/SafetyDataContext';
import { UserRole } from '../types';
import {
  X,
  Search,
  LayoutDashboard,
  Sparkles,
  AlertTriangle,
  Eye,
  Activity,
  HandMetal,
  ShieldAlert,
  CheckSquare,
  ClipboardCheck,
  Zap,
  ListChecks,
  GitFork,
  GraduationCap,
  Siren,
  BarChart3,
  MapPin,
  Lightbulb,
  BookOpen,
  Settings,
  BookMarked,
  UserCheck,
  Building2,
  PhoneCall,
  ChevronRight,
  ShieldCheck,
} from 'lucide-react';

interface MobileMenuDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  activeTab: string;
  onSelectTab: (tab: string) => void;
  onOpenReportHazard: () => void;
  onOpenStopWork: () => void;
  onOpenEmergency: () => void;
}

export const MobileMenuDrawer: React.FC<MobileMenuDrawerProps> = ({
  isOpen,
  onClose,
  activeTab,
  onSelectTab,
  onOpenReportHazard,
  onOpenStopWork,
  onOpenEmergency,
}) => {
  const { currentUser, switchDemoUser } = useAuth();
  const { kpiMetrics, correctiveActions } = useSafetyData();
  const [searchTerm, setSearchTerm] = useState('');
  const [showRoleSelector, setShowRoleSelector] = useState(false);

  if (!isOpen) return null;

  const overdueCount = correctiveActions.filter((c) => c.status === 'OVERDUE').length;

  const rolesList: { role: UserRole; label: string; desc: string; badge: string }[] = [
    { role: 'employee', label: 'Rajesh Sharma (TCPL-7482)', desc: 'Senior Assembly Tech • Plant 1', badge: 'Shop Floor' },
    { role: 'supervisor', label: 'Priya Mukherjee (TCPL-3190)', desc: 'Cell Supervisor • CBM Line', badge: 'Line Sup' },
    { role: 'safety_officer', label: 'Arjun Verma (TCPL-1044)', desc: 'HSE Safety Officer • Plant 1 & 2', badge: 'HSE Field' },
    { role: 'hse_manager', label: 'Dr. Sunita Sen (TCPL-0012)', desc: 'Head of HSE • TCPL Jamshedpur', badge: 'Leadership' },
    { role: 'admin', label: 'Amitava Roy (TCPL-9001)', desc: 'Plant GM & Operations Lead', badge: 'Plant Head' },
  ];

  const allModules = [
    {
      category: 'Shift Operations & Triage',
      items: [
        { id: 'dashboard', label: 'Command Center', icon: LayoutDashboard, badge: 'Live' },
        { id: 'insights', label: 'Safety Intelligence & Insights', icon: Sparkles, badge: 'AI Live', badgeColor: 'bg-[#F97316]/20 text-[#F97316] border-[#F97316]/30' },
        { id: 'hazards', label: 'Report Hazard (Find It, Fix It)', icon: AlertTriangle, badge: `${kpiMetrics.openHazards}`, badgeColor: 'bg-[#F97316]/20 text-[#F97316]' },
        { id: 'near_miss', label: 'Near Miss Reporting', icon: Eye, badge: `${kpiMetrics.nearMisses}` },
        { id: 'stop_work', label: 'Stop Work Authority (SWA)', icon: HandMetal, badge: kpiMetrics.stopWorkActive > 0 ? 'ACTIVE' : null, badgeColor: 'bg-[#EF4444]/20 text-[#EF4444] animate-pulse' },
        { id: 'incidents', label: 'Incident Log (Zero LTI)', icon: Activity, badge: null },
      ],
    },
    {
      category: 'Risk Engineering & Field Tools',
      items: [
        { id: 'risk_assessment', label: 'HIRA Dynamic Risk Matrix', icon: ShieldAlert, badge: null },
        { id: 'capa', label: 'Corrective Actions (CAPA)', icon: CheckSquare, badge: overdueCount > 0 ? `${overdueCount} Overdue` : null, badgeColor: 'bg-[#EF4444]/20 text-[#EF4444]' },
        { id: 'observations', label: 'Behavior Safety (BBS) Audits', icon: ClipboardCheck, badge: null },
        { id: 'checklists', label: 'Pre-Shift CNC Checklists', icon: ListChecks, badge: null },
        { id: 'root_cause', label: 'Root Cause (5-Why & Fishbone)', icon: GitFork, badge: null },
      ],
    },
    {
      category: 'Standards & Learning',
      items: [
        { id: 'critical_controls', label: 'Cummins LiveSafe 12 Rules', icon: Zap, badge: '12 Rules' },
        { id: 'training', label: 'TCPL Safety Academy', icon: GraduationCap, badge: null },
        { id: 'suggestions', label: 'Safety Kaizen Ideas', icon: Lightbulb, badge: null },
        { id: 'knowledge', label: 'Safety SOPs & Standards', icon: BookOpen, badge: null },
        { id: 'references', label: 'Tata & Cummins HSE Manuals', icon: BookMarked, badge: null },
      ],
    },
    {
      category: 'Facility & Administration',
      items: [
        { id: 'map', label: 'Jamshedpur Plant Heatmap', icon: MapPin, badge: 'Plant 1&2' },
        { id: 'emergency', label: 'Emergency Center (Telco OHC)', icon: Siren, badge: 'SPEED DIAL 111', badgeColor: 'bg-[#EF4444]/20 text-[#EF4444]' },
        { id: 'analytics', label: 'Executive Analytics & KPI', icon: BarChart3, badge: null },
        { id: 'admin', label: 'TCPL System & Audit Logs', icon: Settings, badge: currentUser.role === 'admin' ? 'Master' : 'Config' },
      ],
    },
  ];

  const handleItemClick = (id: string) => {
    onSelectTab(id);
    onClose();
  };

  const filteredCategories = allModules
    .map((cat) => ({
      ...cat,
      items: cat.items.filter((item) =>
        item.label.toLowerCase().includes(searchTerm.toLowerCase())
      ),
    }))
    .filter((cat) => cat.items.length > 0);

  return (
    <div className="fixed inset-0 z-50 flex flex-col justify-end select-none">
      {/* Dark overlay backdrop */}
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Slide-over sheet content */}
      <div className="relative bg-[#121417] border-t border-white/15 rounded-t-3xl max-h-[88vh] flex flex-col shadow-2xl z-10 animate-in slide-in-from-bottom duration-200">
        {/* Grab Handle */}
        <div className="flex justify-center pt-3 pb-1" onClick={onClose}>
          <div className="w-12 h-1.5 rounded-full bg-white/20" />
        </div>

        {/* Header with Close and Tata Cummins Branding */}
        <div className="px-5 py-3 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 bg-[#EF4444] rounded flex items-center justify-center font-bold text-white text-xs italic font-mono">
              TCPL
            </div>
            <div>
              <div className="text-xs font-bold text-white uppercase tracking-tight">
                Tata Cummins Safety360
              </div>
              <div className="text-[9px] font-mono text-white/40">
                Jamshedpur Works &bull; 418 LTI-Free Days
              </div>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-white/70 hover:text-white transition-colors"
            aria-label="Close menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Current Active Persona & Role Switcher Bar */}
        <div className="px-5 py-3 bg-black/40 border-b border-white/5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-xs font-bold text-[#F97316]">
                {(currentUser?.name || 'U').slice(0, 2).toUpperCase()}
              </div>
              <div>
                <div className="text-xs font-bold text-white leading-tight">
                  {currentUser?.name}
                </div>
                <div className="text-[10px] text-[#F97316] font-mono uppercase">
                  {currentUser?.role.replace('_', ' ')} &bull; {currentUser?.department}
                </div>
              </div>
            </div>

            <button
              onClick={() => setShowRoleSelector(!showRoleSelector)}
              className="text-[11px] font-mono text-[#F97316] bg-[#F97316]/10 border border-[#F97316]/30 px-2.5 py-1 rounded-md hover:bg-[#F97316]/20 transition-all font-bold cursor-pointer"
            >
              {showRoleSelector ? 'Done' : 'Switch Role'}
            </button>
          </div>

          {/* Expandable Role Selection Dropdown */}
          {showRoleSelector && (
            <div className="mt-3 pt-3 border-t border-white/10 space-y-1.5 animate-in fade-in duration-150">
              <div className="text-[9px] uppercase font-mono text-white/40 font-bold mb-1">
                Select Active Demo Role:
              </div>
              {rolesList.map((r) => (
                <button
                  key={r.role}
                  onClick={() => {
                    switchDemoUser(r.role);
                    setShowRoleSelector(false);
                  }}
                  className={`w-full text-left p-2 rounded-lg border text-xs flex items-center justify-between transition-all ${
                    currentUser?.role === r.role
                      ? 'bg-[#F97316]/15 border-[#F97316] text-white font-bold'
                      : 'bg-white/5 border-white/5 text-white/70 hover:bg-white/10'
                  }`}
                >
                  <div>
                    <div className="text-xs font-semibold">{r.label}</div>
                    <div className="text-[10px] text-white/40">{r.desc}</div>
                  </div>
                  <span className="text-[9px] font-mono uppercase px-1.5 py-0.5 rounded bg-white/5 text-white/60">
                    {r.badge}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Search Field */}
        <div className="p-3 border-b border-white/5">
          <div className="relative">
            <Search className="w-4 h-4 text-white/40 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search safety modules, SOPs, or tools..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-white/5 border border-white/10 rounded-xl text-xs text-white placeholder-white/40 focus:outline-none focus:border-[#F97316]"
            />
          </div>
        </div>

        {/* Scrollable Navigation List */}
        <div className="flex-1 overflow-y-auto px-4 py-3 space-y-4 custom-scrollbar">
          {filteredCategories.map((cat, catIdx) => (
            <div key={catIdx} className="space-y-1.5">
              <div className="text-[10px] font-mono uppercase text-white/40 font-bold px-2 tracking-wider">
                {cat.category}
              </div>
              <div className="grid grid-cols-1 gap-1">
                {cat.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleItemClick(item.id)}
                      className={`w-full flex items-center justify-between p-2.5 rounded-xl text-xs transition-all cursor-pointer ${
                        isActive
                          ? 'bg-[#F97316]/20 border border-[#F97316]/40 text-[#F97316] font-bold shadow-md shadow-[#F97316]/10'
                          : 'bg-white/2 hover:bg-white/5 text-white/75 hover:text-white border border-transparent'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`p-1.5 rounded-lg ${
                            isActive
                              ? 'bg-[#F97316] text-black'
                              : 'bg-white/5 text-white/60'
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                        </div>
                        <span className="text-left font-medium">{item.label}</span>
                      </div>

                      {item.badge && (
                        <span
                          className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded border ${
                            item.badgeColor ||
                            'bg-white/5 text-white/50 border-white/10'
                          }`}
                        >
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Emergency Speed Dial Footer on Mobile */}
        <div className="p-3 bg-black/60 border-t border-white/10 flex items-center justify-between gap-2 safe-area-pb">
          <button
            onClick={() => {
              onClose();
              onOpenEmergency();
            }}
            className="flex-1 py-2.5 bg-[#EF4444] hover:bg-red-600 text-white rounded-xl font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-red-500/20 active:scale-95 transition-all"
          >
            <PhoneCall className="w-4 h-4" />
            <span>Telco OHC (Ext. 9110)</span>
          </button>

          <button
            onClick={() => {
              onClose();
              onOpenReportHazard();
            }}
            className="flex-1 py-2.5 bg-[#F97316] hover:bg-orange-500 text-black rounded-xl font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md shadow-[#F97316]/20 active:scale-95 transition-all"
          >
            <AlertTriangle className="w-4 h-4 stroke-[2.5]" />
            <span>Report Hazard</span>
          </button>
        </div>
      </div>
    </div>
  );
};
