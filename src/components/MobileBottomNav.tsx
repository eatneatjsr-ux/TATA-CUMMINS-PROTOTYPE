import React from 'react';
import {
  LayoutDashboard,
  Sparkles,
  AlertTriangle,
  HandMetal,
  Menu,
  PhoneCall,
  Zap,
} from 'lucide-react';

interface MobileBottomNavProps {
  activeTab: string;
  onSelectTab: (tab: string) => void;
  onOpenReportHazard: () => void;
  onOpenStopWork: () => void;
  onOpenMobileMenu: () => void;
  unreadCount?: number;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  activeTab,
  onSelectTab,
  onOpenReportHazard,
  onOpenStopWork,
  onOpenMobileMenu,
  unreadCount = 0,
}) => {
  const isDashboardActive = activeTab === 'dashboard' || activeTab === 'command_center';
  const isInsightsActive = activeTab === 'insights';
  const isStopWorkActive = activeTab === 'stop_work';

  return (
    <nav
      className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#121417]/95 backdrop-blur-md border-t border-white/10 px-2 py-1.5 shadow-[0_-10px_25px_rgba(0,0,0,0.7)] select-none safe-area-pb"
      aria-label="Mobile Navigation"
    >
      <div className="flex items-center justify-around max-w-lg mx-auto">
        {/* 1. Command Center / Home */}
        <button
          onClick={() => onSelectTab('dashboard')}
          className={`flex flex-col items-center justify-center min-w-[56px] py-1 px-1 rounded-xl transition-all cursor-pointer ${
            isDashboardActive
              ? 'text-[#F97316]'
              : 'text-white/50 hover:text-white/80 active:scale-95'
          }`}
        >
          <div className={`p-1 rounded-lg ${isDashboardActive ? 'bg-[#F97316]/15' : ''}`}>
            <LayoutDashboard className="w-5 h-5" />
          </div>
          <span className="text-[10px] font-medium tracking-tight mt-0.5 font-sans">
            Home
          </span>
        </button>

        {/* 2. Insights & Safety Intelligence */}
        <button
          onClick={() => onSelectTab('insights')}
          className={`flex flex-col items-center justify-center min-w-[56px] py-1 px-1 rounded-xl transition-all cursor-pointer relative ${
            isInsightsActive
              ? 'text-[#F97316]'
              : 'text-white/50 hover:text-white/80 active:scale-95'
          }`}
        >
          <div className={`p-1 rounded-lg ${isInsightsActive ? 'bg-[#F97316]/15' : ''}`}>
            <Sparkles className="w-5 h-5" />
          </div>
          <span className="text-[10px] font-medium tracking-tight mt-0.5 font-sans">
            Insights
          </span>
          <span className="absolute top-1 right-2 w-2 h-2 rounded-full bg-[#22C55E] animate-pulse" />
        </button>

        {/* 3. CENTER ELEVATED THUMB ACTION BUTTON: Quick Report Hazard */}
        <div className="relative -top-3">
          <button
            onClick={onOpenReportHazard}
            className="w-13 h-13 rounded-full bg-gradient-to-tr from-[#F97316] to-amber-500 hover:from-orange-500 hover:to-amber-400 text-black flex items-center justify-center shadow-lg shadow-[#F97316]/40 border-2 border-[#121417] active:scale-90 transition-all cursor-pointer"
            aria-label="Report Hazard Fast"
          >
            <AlertTriangle className="w-6 h-6 stroke-[2.5] text-black" />
          </button>
          <div className="text-[9px] font-bold text-[#F97316] text-center font-mono tracking-tighter mt-0.5 uppercase">
            REPORT
          </div>
        </div>

        {/* 4. SWA (Stop Work Authority) */}
        <button
          onClick={onOpenStopWork}
          className={`flex flex-col items-center justify-center min-w-[56px] py-1 px-1 rounded-xl transition-all cursor-pointer ${
            isStopWorkActive
              ? 'text-[#EF4444]'
              : 'text-[#EF4444]/80 hover:text-[#EF4444] active:scale-95'
          }`}
        >
          <div className="p-1 rounded-lg bg-[#EF4444]/10 border border-[#EF4444]/30">
            <HandMetal className="w-5 h-5 text-[#EF4444]" />
          </div>
          <span className="text-[10px] font-bold text-[#EF4444] tracking-tight mt-0.5 font-mono">
            SWA
          </span>
        </button>

        {/* 5. Menu Drawer */}
        <button
          onClick={onOpenMobileMenu}
          className="flex flex-col items-center justify-center min-w-[56px] py-1 px-1 rounded-xl text-white/60 hover:text-white transition-all cursor-pointer active:scale-95 relative"
        >
          <div className="p-1 rounded-lg bg-white/5">
            <Menu className="w-5 h-5" />
          </div>
          <span className="text-[10px] font-medium tracking-tight mt-0.5 font-sans">
            Menu
          </span>
          {unreadCount > 0 && (
            <span className="absolute top-1 right-2 bg-[#EF4444] text-white text-[8px] font-bold w-3.5 h-3.5 rounded-full flex items-center justify-center">
              {unreadCount}
            </span>
          )}
        </button>
      </div>
    </nav>
  );
};
