import React, { useState, useRef, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useSafetyData } from '../context/SafetyDataContext';
import { UserRole } from '../types';
import {
  Shield,
  AlertTriangle,
  Siren,
  Sparkles,
  Bell,
  Check,
  ChevronDown,
  HandMetal,
  Menu,
} from 'lucide-react';

interface NavbarProps {
  onOpenReportHazard?: () => void;
  onOpenHazardModal?: () => void;
  onOpenEmergency?: () => void;
  onOpenEmergencyModal?: () => void;
  onOpenStopWork?: () => void;
  onOpenStopWorkModal?: () => void;
  onOpenMobileMenu?: () => void;
  onToggleCopilot: () => void;
  onSelectTab: (tab: string) => void;
  activeTab?: string;
  isCopilotOpen?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenReportHazard,
  onOpenHazardModal,
  onOpenEmergency,
  onOpenEmergencyModal,
  onOpenStopWork,
  onOpenStopWorkModal,
  onOpenMobileMenu,
  onToggleCopilot,
  onSelectTab,
  activeTab = 'dashboard',
  isCopilotOpen = false,
}) => {
  const { currentUser, switchDemoUser } = useAuth();
  const { notifications, markNotificationRead, markAllNotificationsRead } = useSafetyData();

  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false);
  const [notifDropdownOpen, setNotifDropdownOpen] = useState(false);

  const roleRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const handleReportHazard = () => {
    if (onOpenHazardModal) onOpenHazardModal();
    else if (onOpenReportHazard) onOpenReportHazard();
  };

  const handleEmergency = () => {
    if (onOpenEmergencyModal) onOpenEmergencyModal();
    else if (onOpenEmergency) onOpenEmergency();
  };

  const handleStopWork = () => {
    if (onOpenStopWorkModal) onOpenStopWorkModal();
    else if (onOpenStopWork) onOpenStopWork();
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (roleRef.current && !roleRef.current.contains(e.target as Node)) {
        setRoleDropdownOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const rolesList: { role: UserRole; label: string; desc: string; badge: string }[] = [
    { role: 'employee', label: 'Rajesh Sharma (TCPL-7482)', desc: 'Senior Assembly Tech • Plant 1 (B-Series)', badge: 'Shop Floor' },
    { role: 'supervisor', label: 'Priya Mukherjee (TCPL-3190)', desc: 'Cell Supervisor • Cylinder Block Line', badge: 'Line Sup' },
    { role: 'safety_officer', label: 'Arjun Verma (TCPL-1044)', desc: 'HSE Safety Officer • Plant 1 & 2', badge: 'HSE Field' },
    { role: 'hse_manager', label: 'Dr. Sunita Sen (TCPL-0012)', desc: 'Head of HSE • TCPL Jamshedpur', badge: 'Leadership' },
    { role: 'admin', label: 'Amitava Roy (TCPL-9001)', desc: 'Plant GM & Operations Lead', badge: 'Plant Head' },
  ];

  const quickNavTabs = [
    { id: 'dashboard', label: 'Command Center' },
    { id: 'insights', label: 'Safety Insights' },
    { id: 'risk_assessment', label: 'HIRA Matrix' },
    { id: 'critical_controls', label: 'LiveSafe 12' },
    { id: 'training', label: 'TCPL Academy' },
    { id: 'analytics', label: 'Analytics' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#121417] border-b border-white/10 select-none">
      {/* Top Tata Cummins Jamshedpur telemetry strip */}
      <div className="bg-[#0B0C0E] border-b border-white/5 px-3 sm:px-4 py-1 text-[10px] text-white/60 flex items-center justify-between font-mono tracking-tight">
        <div className="flex items-center gap-2 overflow-hidden text-ellipsis whitespace-nowrap">
          <span className="bg-[#EF4444]/20 text-[#EF4444] font-bold px-1.5 py-0.2 rounded border border-[#EF4444]/30 text-[9px] uppercase tracking-wider">
            TATA CUMMINS
          </span>
          <span className="text-white/80 font-medium truncate max-w-[200px] sm:max-w-none">
            TCPL Jamshedpur &bull; Safety Operating System
          </span>
          <span className="hidden xl:inline-block text-[#22C55E] bg-[#22C55E]/10 px-1.5 py-0.2 rounded text-[9px] font-bold">
            ZERO HARM: 418 LTI-FREE DAYS
          </span>
        </div>
        <div className="hidden md:flex items-center gap-3 text-white/50 text-[10px]">
          <span>Shift: General A (06:00 - 14:30 IST)</span>
          <span className="text-white/20">|</span>
          <span>Safe Hours: 4,820,150</span>
          <span className="text-white/20">|</span>
          <span className="text-[#22C55E] flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E] animate-ping inline-block"></span>
            LIVE TELEMETRY
          </span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-4">
        {/* Brand Identity & Quick Navigation */}
        <div className="flex items-center gap-3 sm:gap-6">
          {/* Mobile Hamburger Drawer Trigger */}
          {onOpenMobileMenu && (
            <button
              onClick={onOpenMobileMenu}
              className="lg:hidden p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10 active:scale-95 transition-all"
              aria-label="Open Mobile Menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          )}

          <div
            className="flex items-center gap-2.5 cursor-pointer group"
            onClick={() => onSelectTab('dashboard')}
          >
            <div className="flex items-center gap-1">
              <div className="w-7 h-7 sm:w-8 sm:h-8 bg-[#EF4444] rounded flex items-center justify-center font-black text-white text-[11px] sm:text-xs italic shadow-md shadow-[#EF4444]/30 font-mono tracking-tighter">
                TCPL
              </div>
              <div className="w-7 h-7 sm:w-8 sm:h-8 bg-[#F97316] rounded flex items-center justify-center font-black text-black text-[11px] sm:text-xs italic shadow-md shadow-[#F97316]/20">
                360
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-sm sm:text-base font-black tracking-tight text-white font-sans uppercase">
                  TATA CUMMINS
                </span>
                <span className="hidden sm:inline-block text-xs font-bold text-[#F97316] px-1 py-0.2 bg-[#F97316]/10 rounded border border-[#F97316]/30">
                  SAFETY360
                </span>
              </div>
              <div className="text-[8px] sm:text-[9px] font-mono text-white/40 tracking-wider">
                JAMSHEDPUR PLANT 1 & 2
              </div>
            </div>
          </div>

          {/* Bento Header Quick Nav */}
          <div className="hidden lg:flex items-center gap-4 text-[11px] font-semibold uppercase tracking-wider text-white/50 ml-2">
            {quickNavTabs.map((tab) => {
              const isActive = activeTab === tab.id || (tab.id === 'dashboard' && activeTab === 'command_center');
              return (
                <button
                  key={tab.id}
                  onClick={() => onSelectTab(tab.id)}
                  className={`transition-colors py-1 cursor-pointer ${
                    isActive
                      ? 'text-[#F97316] border-b-2 border-[#F97316] pb-0.5'
                      : 'hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Action Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* AI Copilot Trigger */}
          <button
            onClick={onToggleCopilot}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-[11px] font-semibold uppercase tracking-wider transition-all ${
              isCopilotOpen
                ? 'bg-[#F97316]/20 border-[#F97316] text-[#F97316]'
                : 'bg-white/5 hover:bg-white/10 border-white/10 text-white/70 hover:text-white'
            }`}
            title="Open AI Safety Copilot Assistant"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#F97316]" />
            <span className="hidden sm:inline">Copilot</span>
          </button>

          {/* STOP WORK Fast Trigger */}
          <button
            onClick={handleStopWork}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-950/60 hover:bg-red-900/80 border border-red-500/40 text-red-300 text-[11px] font-bold uppercase tracking-wider transition-all active:scale-95"
            title="Initiate Immediate Stop Work Protocol"
          >
            <HandMetal className="w-3.5 h-3.5 text-red-400" />
            <span className="hidden md:inline">Stop Work</span>
          </button>

          {/* EMERGENCY Red Button (as in Design HTML) */}
          <button
            onClick={handleEmergency}
            className="px-4 py-1.5 bg-[#EF4444] text-white text-[11px] font-bold uppercase rounded tracking-widest hover:bg-red-600 transition-colors shadow-lg shadow-red-500/20 active:scale-95"
            title="Emergency Guidance & Protocols"
          >
            Emergency
          </button>

          {/* REPORT NOW Orange Button (as in Design HTML) */}
          <button
            onClick={handleReportHazard}
            className="px-4 py-1.5 bg-[#F97316] text-black text-[11px] font-bold uppercase rounded tracking-widest hover:bg-orange-500 transition-colors shadow-md shadow-[#F97316]/20 active:scale-95 cursor-pointer flex items-center gap-1"
            id="btn-report-hazard-nav"
          >
            <AlertTriangle className="w-3.5 h-3.5 text-black stroke-[2.5]" />
            <span>Report Now</span>
          </button>

          {/* Notification Bell */}
          <div className="relative" ref={notifRef}>
            <button
              onClick={() => setNotifDropdownOpen(!notifDropdownOpen)}
              className="relative p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 hover:text-white transition-colors border border-white/10"
              aria-label="Notifications"
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#EF4444] text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center animate-bounce">
                  {unreadCount}
                </span>
              )}
            </button>

            {/* Notification Dropdown Drawer */}
            {notifDropdownOpen && (
              <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-xl bg-[#121417] border border-white/10 shadow-2xl z-50 p-4 text-[#E0E0E0] animate-in fade-in slide-in-from-top-2 duration-150">
                <div className="flex items-center justify-between pb-3 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-xs uppercase tracking-widest text-white/60">Safety Notifications</span>
                    {unreadCount > 0 && (
                      <span className="text-[9px] px-2 py-0.5 bg-[#EF4444]/20 text-[#EF4444] rounded-full font-bold border border-[#EF4444]/30">
                        {unreadCount} New
                      </span>
                    )}
                  </div>
                  {unreadCount > 0 && (
                    <button
                      onClick={markAllNotificationsRead}
                      className="text-[11px] text-[#F97316] hover:underline"
                    >
                      Mark all read
                    </button>
                  )}
                </div>

                <div className="mt-3 max-h-72 overflow-y-auto space-y-2 pr-1 custom-scrollbar">
                  {notifications.length === 0 ? (
                    <p className="text-xs text-white/40 text-center py-4">No notifications.</p>
                  ) : (
                    notifications.map((n) => (
                      <div
                        key={n.id}
                        onClick={() => {
                          markNotificationRead(n.id);
                          if (n.linkTab) onSelectTab(n.linkTab);
                          setNotifDropdownOpen(false);
                        }}
                        className={`p-2.5 rounded-lg border text-xs cursor-pointer transition-colors ${
                          n.read
                            ? 'bg-white/2 border-white/5 text-white/50'
                            : 'bg-white/5 border-white/10 text-white/90'
                        }`}
                      >
                        <div className="flex items-center justify-between font-semibold">
                          <span className={n.read ? 'text-white/60' : 'text-[#F97316]'}>{n.title}</span>
                          <span className="text-[10px] text-white/30 font-mono">{n.timestamp}</span>
                        </div>
                        <p className="mt-1 text-white/70 line-clamp-2">{n.message}</p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* User Persona Capsule (Bento Avatar) */}
          <div className="relative" ref={roleRef}>
            <button
              onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}
              className="flex items-center gap-2 pl-1 pr-2.5 py-1 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
            >
              <div className="w-7 h-7 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-xs font-bold text-white uppercase">
                {(currentUser?.name || 'User').split(' ').map((n) => n[0]).join('').slice(0, 2)}
              </div>
              <div className="text-left hidden md:block">
                <div className="text-xs font-bold leading-tight text-white">{currentUser?.name || 'User'}</div>
                <div className="text-[9px] text-[#F97316] uppercase font-mono tracking-wider">
                  {(currentUser?.role || 'employee').replace('_', ' ')}
                </div>
              </div>
              <ChevronDown className="w-3 h-3 text-white/40" />
            </button>

            {roleDropdownOpen && (
              <div className="absolute right-0 mt-2 w-72 rounded-xl bg-[#121417] border border-white/10 shadow-2xl z-50 p-2 text-[#E0E0E0]">
                <div className="px-3 py-2 border-b border-white/10 mb-1">
                  <div className="text-[10px] uppercase tracking-widest text-white/40 font-bold">
                    Switch TCPL Plant Role
                  </div>
                  <div className="text-xs text-white/60 mt-0.5">
                    Experience role-tailored dashboards and Tata Cummins safety workflows.
                  </div>
                </div>

                <div className="space-y-1">
                  {rolesList.map((item) => {
                    const isSelected = currentUser.role === item.role;
                    return (
                      <button
                        key={item.role}
                        onClick={() => {
                          switchDemoUser(item.role);
                          setRoleDropdownOpen(false);
                        }}
                        className={`w-full flex items-center justify-between p-2.5 rounded-lg text-left text-xs transition-colors ${
                          isSelected
                            ? 'bg-[#F97316]/20 border border-[#F97316]/40 text-[#F97316]'
                            : 'hover:bg-white/5 text-white/70'
                        }`}
                      >
                        <div>
                          <div className="font-bold flex items-center gap-1.5">
                            <span>{item.label}</span>
                            <span className="text-[9px] px-1 py-0.2 rounded bg-white/5 text-white/40 border border-white/10 font-mono">
                              {item.badge}
                            </span>
                          </div>
                          <p className="text-[10px] text-white/40 mt-0.5">{item.desc}</p>
                        </div>
                        {isSelected && <Check className="w-4 h-4 text-[#F97316]" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
