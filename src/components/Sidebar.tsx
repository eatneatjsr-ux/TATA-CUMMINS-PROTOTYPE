import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useSafetyData } from '../context/SafetyDataContext';
import {
  LayoutDashboard,
  AlertTriangle,
  Eye,
  Activity,
  ShieldAlert,
  CheckSquare,
  ClipboardCheck,
  Zap,
  GraduationCap,
  Siren,
  BarChart3,
  BookOpen,
  Settings,
  HandMetal,
  GitFork,
  Lightbulb,
  ListChecks,
  MapPin,
  BookMarked,
  Layers,
  Sparkles,
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  onSelectTab: (tab: string) => void;
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, onSelectTab }) => {
  const { currentUser } = useAuth();
  const { kpiMetrics, correctiveActions } = useSafetyData();

  const overdueCount = correctiveActions.filter((c) => c.status === 'OVERDUE').length;

  const mainNavigation = [
    { id: 'dashboard', label: 'Command Center', icon: LayoutDashboard, badge: null },
    { id: 'insights', label: 'Safety Intelligence & Insights', icon: Sparkles, badge: 'AI Live', badgeColor: 'bg-[#F97316]/20 text-[#F97316] border-[#F97316]/30' },
    { id: 'hazards', label: 'Report Hazard', icon: AlertTriangle, badge: kpiMetrics.openHazards > 0 ? `${kpiMetrics.openHazards}` : null, badgeColor: 'bg-[#F97316]/20 text-[#F97316] border-[#F97316]/30' },
    { id: 'near_miss', label: 'Near Miss (Find It, Fix It)', icon: Eye, badge: kpiMetrics.nearMisses > 0 ? `${kpiMetrics.nearMisses}` : null, badgeColor: 'bg-[#3B82F6]/20 text-[#3B82F6] border-[#3B82F6]/30' },
    { id: 'incidents', label: 'Incident Log (Zero LTI)', icon: Activity, badge: null },
    { id: 'stop_work', label: 'Stop Work Authority (SWA)', icon: HandMetal, badge: kpiMetrics.stopWorkActive > 0 ? 'ACTIVE' : null, badgeColor: 'bg-[#EF4444]/20 text-[#EF4444] border-[#EF4444]/40 animate-pulse' },
    { id: 'risk_assessment', label: 'HIRA Risk Assessment', icon: ShieldAlert, badge: null },
    { id: 'capa', label: 'Corrective Actions (CAPA)', icon: CheckSquare, badge: overdueCount > 0 ? `${overdueCount} Overdue` : null, badgeColor: 'bg-[#EF4444]/20 text-[#EF4444]' },
    { id: 'observations', label: 'Behavior Safety (BBS)', icon: ClipboardCheck, badge: null },
    { id: 'critical_controls', label: 'Cummins LiveSafe 12', icon: Zap, badge: 'LiveSafe' },
    { id: 'checklists', label: 'Pre-Shift Checklists', icon: ListChecks, badge: null },
    { id: 'root_cause', label: 'Root Cause (5-Why/Fishbone)', icon: GitFork, badge: null },
    { id: 'training', label: 'TCPL Safety Academy', icon: GraduationCap, badge: null },
    { id: 'emergency', label: 'Emergency Center (OHC)', icon: Siren, badge: 'TELCO OHC', badgeColor: 'bg-[#EF4444]/20 text-[#EF4444] font-bold' },
    { id: 'analytics', label: 'Executive Analytics', icon: BarChart3, badge: null },
    { id: 'map', label: 'Jamshedpur Plant Heatmap', icon: MapPin, badge: 'Plant 1&2' },
    { id: 'suggestions', label: 'Safety Kaizen Ideas', icon: Lightbulb, badge: null },
    { id: 'knowledge', label: 'Safety SOPs & Standards', icon: BookOpen, badge: null },
    { id: 'admin', label: 'TCPL Admin & Audit Logs', icon: Settings, badge: currentUser.role === 'admin' ? 'Master' : 'Config' },
    { id: 'references', label: 'Tata & Cummins HSE Rules', icon: BookMarked, badge: null },
  ];

  return (
    <aside className="hidden lg:flex w-64 bg-[#0B0C0E] border-r border-white/10 flex-col h-[calc(100vh-4rem)] sticky top-16 select-none shrink-0">
      {/* Tata Cummins Operating Framework Header */}
      <div className="p-3 border-b border-white/5 bg-[#121417]">
        <div className="text-[10px] uppercase font-mono text-white/60 font-bold tracking-wider mb-1 flex items-center gap-1.5">
          <Layers className="w-3 h-3 text-[#EF4444]" />
          <span>TCPL HSE Operating System</span>
        </div>
        <div className="text-[10px] font-mono text-[#F97316] font-semibold leading-tight">
          FIND IT &rarr; STOP IT &rarr; FIX IT &rarr; SUSTAIN
        </div>
      </div>

      {/* Nav links */}
      <div className="flex-1 overflow-y-auto py-3 px-2 space-y-1 custom-scrollbar">
        {mainNavigation.map((item) => {
          const Icon = item.icon;
          const isActive =
            activeTab === item.id ||
            (item.id === 'dashboard' && activeTab === 'command_center') ||
            (item.id === 'capa' && activeTab === 'corrective_actions') ||
            (item.id === 'critical_controls' && activeTab === 'critical_safety') ||
            (item.id === 'map' && activeTab === 'safety_map');

          return (
            <button
              key={item.id}
              onClick={() => onSelectTab(item.id)}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs transition-all group cursor-pointer ${
                isActive
                  ? 'bg-[#F97316]/15 border-l-2 border-[#F97316] text-[#F97316] font-bold shadow-sm'
                  : 'text-white/50 hover:text-white hover:bg-white/5 font-medium'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Icon
                  className={`w-4 h-4 transition-colors ${
                    isActive ? 'text-[#F97316]' : 'text-white/40 group-hover:text-white/70'
                  }`}
                />
                <span className="tracking-wide text-left">{item.label}</span>
              </div>
              {item.badge && (
                <span
                  className={`text-[9px] px-1.5 py-0.2 rounded font-mono font-bold border ${
                    item.badgeColor || 'bg-white/5 text-white/40 border-white/10'
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* User Status Footer */}
      <div className="p-3 border-t border-white/10 bg-[#121417]">
        <div className="flex items-center justify-between text-xs text-white/40 font-mono">
          <span>Active Role:</span>
          <span className="text-[#F97316] font-bold uppercase">{currentUser.role.replace('_', ' ')}</span>
        </div>
        <div className="text-[10px] text-white/50 mt-1 truncate">
          {currentUser.department}
        </div>
      </div>
    </aside>
  );
};
