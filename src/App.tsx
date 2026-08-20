import React, { useState } from 'react';
import { AuthProvider } from './context/AuthContext';
import { SafetyDataProvider } from './context/SafetyDataContext';
import { ToastContainer } from './components/ToastContainer';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { SafetyPulse } from './components/SafetyPulse';
import { ReportHazardModal } from './components/ReportHazardModal';
import { StopWorkModal } from './components/StopWorkModal';
import { EmergencyModal } from './components/EmergencyModal';
import { AICopilotDrawer } from './components/AICopilotDrawer';

// Views
import { CommandCenterView } from './views/CommandCenterView';
import { HazardsView } from './views/HazardsView';
import { NearMissView } from './views/NearMissView';
import { IncidentsView } from './views/IncidentsView';
import { StopWorkView } from './views/StopWorkView';
import { RiskAssessmentView } from './views/RiskAssessmentView';
import { CorrectiveActionsView } from './views/CorrectiveActionsView';
import { SafetyObservationsView } from './views/SafetyObservationsView';
import { CriticalSafetyView } from './views/CriticalSafetyView';
import { ChecklistsView } from './views/ChecklistsView';
import { RootCauseView } from './views/RootCauseView';
import { TrainingCenterView } from './views/TrainingCenterView';
import { EmergencyCenterView } from './views/EmergencyCenterView';
import { AnalyticsView } from './views/AnalyticsView';
import { SafetyMapView } from './views/SafetyMapView';
import { SuggestionsView } from './views/SuggestionsView';
import { SafetyKnowledgeView } from './views/SafetyKnowledgeView';
import { AdminPanelView } from './views/AdminPanelView';
import { ReferencesView } from './views/ReferencesView';

const MainLayout: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(false);
  const [isCopilotOpen, setIsCopilotOpen] = useState<boolean>(false);
  const [isHazardModalOpen, setIsHazardModalOpen] = useState<boolean>(false);
  const [isStopWorkModalOpen, setIsStopWorkModalOpen] = useState<boolean>(false);
  const [isEmergencyModalOpen, setIsEmergencyModalOpen] = useState<boolean>(false);

  const renderActiveView = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <CommandCenterView
            onSelectTab={setActiveTab}
            onOpenReportHazard={() => setIsHazardModalOpen(true)}
            onOpenStopWork={() => setIsStopWorkModalOpen(true)}
            onToggleCopilot={() => setIsCopilotOpen((prev) => !prev)}
          />
        );
      case 'hazards':
        return (
          <HazardsView
            onOpenReportModal={() => setIsHazardModalOpen(true)}
            onSelectTab={setActiveTab}
          />
        );
      case 'near_miss':
        return <NearMissView onSelectTab={setActiveTab} />;
      case 'incidents':
        return <IncidentsView onSelectTab={setActiveTab} />;
      case 'stop_work':
        return <StopWorkView onOpenStopWorkModal={() => setIsStopWorkModalOpen(true)} />;
      case 'risk_assessment':
        return <RiskAssessmentView />;
      case 'capa':
        return <CorrectiveActionsView />;
      case 'observations':
        return <SafetyObservationsView />;
      case 'critical_controls':
        return <CriticalSafetyView />;
      case 'checklists':
        return <ChecklistsView />;
      case 'root_cause':
        return <RootCauseView />;
      case 'training':
        return <TrainingCenterView />;
      case 'emergency':
        return <EmergencyCenterView />;
      case 'analytics':
        return <AnalyticsView />;
      case 'map':
        return <SafetyMapView />;
      case 'suggestions':
        return <SuggestionsView />;
      case 'knowledge':
        return <SafetyKnowledgeView />;
      case 'admin':
        return <AdminPanelView />;
      case 'references':
        return <ReferencesView />;
      default:
        return (
          <CommandCenterView
            onSelectTab={setActiveTab}
            onOpenReportHazard={() => setIsHazardModalOpen(true)}
            onOpenStopWork={() => setIsStopWorkModalOpen(true)}
            onToggleCopilot={() => setIsCopilotOpen((prev) => !prev)}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0C0E] text-[#E0E0E0] flex flex-col antialiased selection:bg-[#F97316] selection:text-black font-sans">
      {/* Top Main Navigation */}
      <Navbar
        onOpenHazardModal={() => setIsHazardModalOpen(true)}
        onOpenStopWorkModal={() => setIsStopWorkModalOpen(true)}
        onOpenEmergencyModal={() => setIsEmergencyModalOpen(true)}
        onToggleCopilot={() => setIsCopilotOpen((prev) => !prev)}
        isCopilotOpen={isCopilotOpen}
      />

      {/* Main Workspace Frame */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar */}
        <Sidebar
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          isCollapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed((prev) => !prev)}
        />

        {/* Content View Container */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto w-full custom-scrollbar">
          {renderActiveView()}
        </main>
      </div>

      {/* Interactive Global Modals */}
      <ReportHazardModal
        isOpen={isHazardModalOpen}
        onClose={() => setIsHazardModalOpen(false)}
      />

      <StopWorkModal
        isOpen={isStopWorkModalOpen}
        onClose={() => setIsStopWorkModalOpen(false)}
      />

      <EmergencyModal
        isOpen={isEmergencyModalOpen}
        onClose={() => setIsEmergencyModalOpen(false)}
      />

      {/* AI HSE Copilot Drawer */}
      <AICopilotDrawer
        isOpen={isCopilotOpen}
        onClose={() => setIsCopilotOpen(false)}
        onSelectTab={setActiveTab}
      />

      {/* Toast Notification Container */}
      <ToastContainer />
    </div>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <SafetyDataProvider>
        <MainLayout />
      </SafetyDataProvider>
    </AuthProvider>
  );
}
