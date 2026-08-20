import React, { createContext, useContext, useState, useMemo } from 'react';
import {
  HazardReport,
  NearMissReport,
  IncidentReport,
  StopWorkReport,
  RiskAssessmentItem,
  CorrectiveAction,
  SafetyObservation,
  SafetySuggestion,
  TrainingCourse,
  UserTrainingProgress,
  AuditLogEntry,
  NotificationItem,
  ChecklistSubmission,
  EmergencyContact,
  FactoryMapZone,
  RiskLevel,
  HazardStatus,
  NearMissStatus,
  IncidentStage,
  StopWorkStatus,
  CAPAStatus,
} from '../types';
import {
  INITIAL_HAZARDS,
  INITIAL_NEAR_MISSES,
  INITIAL_INCIDENTS,
  INITIAL_STOP_WORK_REPORTS,
  INITIAL_CORRECTIVE_ACTIONS,
  INITIAL_RISK_ASSESSMENTS,
  INITIAL_OBSERVATIONS,
  INITIAL_SUGGESTIONS,
  INITIAL_TRAINING_COURSES,
  INITIAL_AUDIT_LOGS,
  INITIAL_NOTIFICATIONS,
  DEMO_EMERGENCY_CONTACTS,
  DEMO_FACTORY_ZONES,
} from '../mockData';
import { useAuth } from './AuthContext';

export interface Toast {
  id: string;
  type: 'success' | 'warning' | 'error' | 'info';
  title: string;
  message: string;
}

interface SafetyDataContextType {
  hazards: HazardReport[];
  nearMisses: NearMissReport[];
  incidents: IncidentReport[];
  stopWorkReports: StopWorkReport[];
  riskAssessments: RiskAssessmentItem[];
  correctiveActions: CorrectiveAction[];
  observations: SafetyObservation[];
  suggestions: SafetySuggestion[];
  trainingCourses: TrainingCourse[];
  trainingProgress: Record<string, UserTrainingProgress>;
  checklistSubmissions: ChecklistSubmission[];
  emergencyContacts: EmergencyContact[];
  factoryZones: FactoryMapZone[];
  auditLogs: AuditLogEntry[];
  notifications: NotificationItem[];
  toasts: Toast[];

  // Actions
  addHazard: (data: Omit<HazardReport, 'id' | 'createdAt' | 'updatedAt'>) => HazardReport;
  updateHazardStatus: (id: string, status: HazardStatus, assignedTo?: string) => void;
  addNearMiss: (data: Omit<NearMissReport, 'id' | 'createdAt' | 'updatedAt'>) => NearMissReport;
  advanceNearMissStage: (id: string, nextStatus: NearMissStatus, notes?: string) => void;
  addIncident: (data: Omit<IncidentReport, 'id' | 'createdAt' | 'updatedAt'>) => IncidentReport;
  advanceIncidentStage: (id: string, nextStage: IncidentStage, details?: { rootCauseSummary?: string; lessonLearned?: string }) => void;
  addStopWork: (data: Omit<StopWorkReport, 'id' | 'createdAt' | 'updatedAt'>) => StopWorkReport;
  updateStopWorkStatus: (id: string, status: StopWorkStatus, notes?: { controlImplemented?: string; learningShared?: string }) => void;
  addRiskAssessment: (data: Omit<RiskAssessmentItem, 'id'>) => RiskAssessmentItem;
  updateRiskAssessmentStatus: (id: string, status: 'Approved' | 'Draft' | 'Needs Review') => void;
  addCorrectiveAction: (data: Omit<CorrectiveAction, 'id' | 'createdAt'>) => CorrectiveAction;
  updateCAPAStatus: (id: string, status: CAPAStatus, evidenceNotes?: string) => void;
  addObservation: (data: Omit<SafetyObservation, 'id' | 'createdAt'>) => SafetyObservation;
  addSuggestion: (data: Omit<SafetySuggestion, 'id' | 'createdAt' | 'likes' | 'commentsCount'>) => SafetySuggestion;
  likeSuggestion: (id: string) => void;
  updateSuggestionStatus: (id: string, status: 'SUBMITTED' | 'UNDER_REVIEW' | 'IMPLEMENTED' | 'REJECTED') => void;
  recordChecklistSubmission: (submission: Omit<ChecklistSubmission, 'id' | 'submittedAt'>) => ChecklistSubmission;
  completeTrainingQuiz: (courseId: string, score: number) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  showToast: (type: 'success' | 'warning' | 'error' | 'info', title: string, message: string) => void;
  removeToast: (id: string) => void;

  // KPI Computations
  kpiMetrics: {
    openHazards: number;
    highRiskHazards: number;
    nearMisses: number;
    openActions: number;
    overdueActions: number;
    safetyObservations: number;
    trainingDue: number;
    criticalControlsRequiringAttention: number;
    safeBehaviorRate: number;
    stopWorkActive: number;
  };
}

const SafetyDataContext = createContext<SafetyDataContextType | undefined>(undefined);

export const SafetyDataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { currentUser } = useAuth();

  const [hazards, setHazards] = useState<HazardReport[]>(INITIAL_HAZARDS);
  const [nearMisses, setNearMisses] = useState<NearMissReport[]>(INITIAL_NEAR_MISSES);
  const [incidents, setIncidents] = useState<IncidentReport[]>(INITIAL_INCIDENTS);
  const [stopWorkReports, setStopWorkReports] = useState<StopWorkReport[]>(INITIAL_STOP_WORK_REPORTS);
  const [riskAssessments, setRiskAssessments] = useState<RiskAssessmentItem[]>(INITIAL_RISK_ASSESSMENTS);
  const [correctiveActions, setCorrectiveActions] = useState<CorrectiveAction[]>(INITIAL_CORRECTIVE_ACTIONS);
  const [observations, setObservations] = useState<SafetyObservation[]>(INITIAL_OBSERVATIONS);
  const [suggestions, setSuggestions] = useState<SafetySuggestion[]>(INITIAL_SUGGESTIONS);
  const [trainingCourses] = useState<TrainingCourse[]>(INITIAL_TRAINING_COURSES);
  const [trainingProgress, setTrainingProgress] = useState<Record<string, UserTrainingProgress>>({
    'TRN-101': { courseId: 'TRN-101', completed: true, score: 100, completedAt: '2026-08-10', certificateId: 'CERT-TC-7482' },
  });
  const [checklistSubmissions, setChecklistSubmissions] = useState<ChecklistSubmission[]>([]);
  const [emergencyContacts] = useState<EmergencyContact[]>(DEMO_EMERGENCY_CONTACTS);
  const [factoryZones, setFactoryZones] = useState<FactoryMapZone[]>(DEMO_FACTORY_ZONES);
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>(INITIAL_AUDIT_LOGS);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [toasts, setToasts] = useState<Toast[]>([]);

  const showToast = (type: 'success' | 'warning' | 'error' | 'info', title: string, message: string) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`;
    setToasts((prev) => [...prev, { id, type, title, message }]);
    setTimeout(() => {
      removeToast(id);
    }, 4500);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const addAuditLog = (
    action: string,
    objectType: string,
    objectId: string,
    details: string,
    previousStatus?: string,
    newStatus?: string
  ) => {
    const log: AuditLogEntry = {
      id: `AUD-${Date.now()}`,
      userName: currentUser.name,
      userRole: currentUser.role,
      action,
      objectType,
      objectId,
      previousStatus,
      newStatus,
      details,
      timestamp: new Date().toISOString(),
    };
    setAuditLogs((prev) => [log, ...prev]);
  };

  // Add Hazard
  const addHazard = (data: Omit<HazardReport, 'id' | 'createdAt' | 'updatedAt'>): HazardReport => {
    const nextNum = 420 + hazards.length + 1;
    const newId = `HZ-2026-${String(nextNum).padStart(5, '0')}`;
    const newHazard: HazardReport = {
      ...data,
      id: newId,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setHazards((prev) => [newHazard, ...prev]);
    addAuditLog('CREATE_HAZARD_REPORT', 'HazardReport', newId, `Reported hazard in ${data.workArea}: ${data.title}`, undefined, data.status);

    // If High or Critical Risk, automatically notify and create auto-CAPA
    if (data.riskLevel === 'HIGH' || data.riskLevel === 'CRITICAL') {
      const capaId = `CA-2026-${String(310 + correctiveActions.length + 1).padStart(5, '0')}`;
      const autoCapa: CorrectiveAction = {
        id: capaId,
        sourceType: 'HAZARD',
        sourceReferenceId: newId,
        issueDescription: data.title,
        riskLevel: data.riskLevel,
        actionRequired: `Investigate and implement primary barrier control for: ${data.potentialConsequence}`,
        responsiblePerson: 'Area Safety Lead',
        department: data.department,
        dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        status: 'OPEN',
        createdAt: new Date().toISOString(),
      };
      setCorrectiveActions((prev) => [autoCapa, ...prev]);
      newHazard.correctiveActionId = capaId;

      const notif: NotificationItem = {
        id: `notif-${Date.now()}`,
        type: 'CRITICAL_HAZARD',
        title: `High Risk Hazard Logged (${newId})`,
        message: `${data.title} in ${data.workArea} requires immediate control.`,
        timestamp: 'Just now',
        read: false,
        linkTab: 'hazards',
      };
      setNotifications((prev) => [notif, ...prev]);
    }

    showToast('success', 'Hazard Registered', `Safety Observation ${newId} recorded with immediate action logged.`);
    return newHazard;
  };

  const updateHazardStatus = (id: string, status: HazardStatus, assignedTo?: string) => {
    setHazards((prev) =>
      prev.map((h) => {
        if (h.id === id) {
          addAuditLog('UPDATE_HAZARD_STATUS', 'HazardReport', id, `Status updated to ${status}`, h.status, status);
          return {
            ...h,
            status,
            assignedTo: assignedTo || h.assignedTo,
            updatedAt: new Date().toISOString(),
            closedAt: status === 'CLOSED' ? new Date().toISOString() : h.closedAt,
          };
        }
        return h;
      })
    );
    showToast('info', 'Hazard Updated', `Hazard ${id} is now ${status.replace('_', ' ')}.`);
  };

  // Near Miss
  const addNearMiss = (data: Omit<NearMissReport, 'id' | 'createdAt' | 'updatedAt'>): NearMissReport => {
    const nextNum = 180 + nearMisses.length + 1;
    const newId = `NM-2026-${String(nextNum).padStart(5, '0')}`;
    const newNearMiss: NearMissReport = {
      ...data,
      id: newId,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setNearMisses((prev) => [newNearMiss, ...prev]);
    addAuditLog('REPORT_NEAR_MISS', 'NearMissReport', newId, `Logged near-miss: ${data.title}`, undefined, data.status);
    showToast('success', 'Near Miss Registered', `Near Miss ${newId} logged for root-cause investigation.`);
    return newNearMiss;
  };

  const advanceNearMissStage = (id: string, nextStatus: NearMissStatus, notes?: string) => {
    setNearMisses((prev) =>
      prev.map((nm) => {
        if (nm.id === id) {
          addAuditLog('ADVANCE_NEAR_MISS_STAGE', 'NearMissReport', id, `Stage advanced to ${nextStatus}`, nm.status, nextStatus);
          return {
            ...nm,
            status: nextStatus,
            rootCauseNotes: notes || nm.rootCauseNotes,
            updatedAt: new Date().toISOString(),
          };
        }
        return nm;
      })
    );
    showToast('info', 'Near Miss Stage Advanced', `${id} is now in ${nextStatus} stage.`);
  };

  // Incident
  const addIncident = (data: Omit<IncidentReport, 'id' | 'createdAt' | 'updatedAt'>): IncidentReport => {
    const nextNum = 50 + incidents.length + 1;
    const newId = `IN-2026-${String(nextNum).padStart(5, '0')}`;
    const newIncident: IncidentReport = {
      ...data,
      id: newId,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setIncidents((prev) => [newIncident, ...prev]);
    addAuditLog('REPORT_INCIDENT', 'IncidentReport', newId, `Reported incident ${data.title}`, undefined, data.stage);
    showToast('warning', 'Incident Registered', `Incident ${newId} registered. Secure and investigate immediately.`);
    return newIncident;
  };

  const advanceIncidentStage = (
    id: string,
    nextStage: IncidentStage,
    details?: { rootCauseSummary?: string; lessonLearned?: string }
  ) => {
    setIncidents((prev) =>
      prev.map((inc) => {
        if (inc.id === id) {
          addAuditLog('ADVANCE_INCIDENT_STAGE', 'IncidentReport', id, `Stage updated to ${nextStage}`, inc.stage, nextStage);
          return {
            ...inc,
            stage: nextStage,
            rootCauseSummary: details?.rootCauseSummary || inc.rootCauseSummary,
            lessonLearned: details?.lessonLearned || inc.lessonLearned,
            updatedAt: new Date().toISOString(),
          };
        }
        return inc;
      })
    );
    showToast('info', 'Incident Updated', `${id} moved to ${nextStage}.`);
  };

  // Stop Work
  const addStopWork = (data: Omit<StopWorkReport, 'id' | 'createdAt' | 'updatedAt'>): StopWorkReport => {
    const nextNum = 15 + stopWorkReports.length + 1;
    const newId = `SW-2026-${String(nextNum).padStart(5, '0')}`;
    const newReport: StopWorkReport = {
      ...data,
      id: newId,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setStopWorkReports((prev) => [newReport, ...prev]);
    addAuditLog('STOP_WORK_INTERVENTION', 'StopWorkReport', newId, `Intervention: ${data.whyWorkWasStopped}`, undefined, data.status);

    const notif: NotificationItem = {
      id: `notif-${Date.now()}`,
      type: 'STOP_WORK',
      title: `STOP WORK INTERVENTION (${newId})`,
      message: `Work stopped at ${data.location}: ${data.whyWorkWasStopped}`,
      timestamp: 'Just now',
      read: false,
      linkTab: 'stop_work',
    };
    setNotifications((prev) => [notif, ...prev]);

    showToast('error', 'STOP WORK INITIATED', `Stop-Work order ${newId} broadcasted. Stopping unsafe work is a safety intervention!`);
    return newReport;
  };

  const updateStopWorkStatus = (
    id: string,
    status: StopWorkStatus,
    notes?: { controlImplemented?: string; learningShared?: string }
  ) => {
    setStopWorkReports((prev) =>
      prev.map((sw) => {
        if (sw.id === id) {
          addAuditLog('UPDATE_STOP_WORK_STATUS', 'StopWorkReport', id, `Stop work status changed to ${status}`, sw.status, status);
          return {
            ...sw,
            status,
            controlImplemented: notes?.controlImplemented || sw.controlImplemented,
            learningShared: notes?.learningShared || sw.learningShared,
            workRestartedAt: status === 'RESTARTED' || status === 'CLOSED' ? new Date().toISOString() : sw.workRestartedAt,
            updatedAt: new Date().toISOString(),
          };
        }
        return sw;
      })
    );
    showToast('success', 'Stop Work Status Updated', `${id} status changed to ${status}.`);
  };

  // Risk Assessment
  const addRiskAssessment = (data: Omit<RiskAssessmentItem, 'id'>): RiskAssessmentItem => {
    const newId = `HIRA-2026-${String(riskAssessments.length + 1).padStart(3, '0')}`;
    const newItem: RiskAssessmentItem = {
      ...data,
      id: newId,
    };
    setRiskAssessments((prev) => [newItem, ...prev]);
    addAuditLog('CREATE_HIRA_ITEM', 'RiskAssessmentItem', newId, `Created HIRA for ${data.activityOrArea}`);
    showToast('success', 'HIRA Assessment Added', `${newId} saved for ${data.activityOrArea}.`);
    return newItem;
  };

  const updateRiskAssessmentStatus = (id: string, status: 'Approved' | 'Draft' | 'Needs Review') => {
    setRiskAssessments((prev) =>
      prev.map((r) => {
        if (r.id === id) {
          addAuditLog('UPDATE_HIRA_STATUS', 'RiskAssessmentItem', id, `Status changed to ${status}`, r.reviewStatus, status);
          return { ...r, reviewStatus: status };
        }
        return r;
      })
    );
    showToast('info', 'HIRA Status Updated', `Assessment ${id} marked as ${status}.`);
  };

  // CAPA
  const addCorrectiveAction = (data: Omit<CorrectiveAction, 'id' | 'createdAt'>): CorrectiveAction => {
    const nextNum = 315 + correctiveActions.length + 1;
    const newId = `CA-2026-${String(nextNum).padStart(5, '0')}`;
    const newCapa: CorrectiveAction = {
      ...data,
      id: newId,
      createdAt: new Date().toISOString(),
    };
    setCorrectiveActions((prev) => [newCapa, ...prev]);
    addAuditLog('CREATE_CORRECTIVE_ACTION', 'CorrectiveAction', newId, `Assigned to ${data.responsiblePerson}`);
    showToast('success', 'Corrective Action Created', `${newId} assigned with due date ${data.dueDate}.`);
    return newCapa;
  };

  const updateCAPAStatus = (id: string, status: CAPAStatus, evidenceNotes?: string) => {
    setCorrectiveActions((prev) =>
      prev.map((ca) => {
        if (ca.id === id) {
          addAuditLog('UPDATE_CAPA_STATUS', 'CorrectiveAction', id, `CAPA status updated to ${status}`, ca.status, status);
          return {
            ...ca,
            status,
            evidenceNotes: evidenceNotes || ca.evidenceNotes,
            closureDate: status === 'CLOSED' ? new Date().toISOString().split('T')[0] : ca.closureDate,
            verifiedAt: status === 'CLOSED' ? new Date().toISOString() : ca.verifiedAt,
            verificationOfficer: status === 'CLOSED' ? currentUser.name : ca.verificationOfficer,
          };
        }
        return ca;
      })
    );
    showToast('success', 'CAPA Updated', `Action ${id} is now ${status}.`);
  };

  // Observations
  const addObservation = (data: Omit<SafetyObservation, 'id' | 'createdAt'>): SafetyObservation => {
    const nextNum = 140 + observations.length + 1;
    const newId = `OBS-2026-${String(nextNum).padStart(5, '0')}`;
    const newObs: SafetyObservation = {
      ...data,
      id: newId,
      createdAt: new Date().toISOString(),
    };
    setObservations((prev) => [newObs, ...prev]);
    addAuditLog('LOG_SAFETY_OBSERVATION', 'SafetyObservation', newId, `Observation (${data.type}) in ${data.department}`);
    showToast('success', 'Safety Observation Logged', `Thank you! Observation ${newId} registered.`);
    return newObs;
  };

  // Suggestions
  const addSuggestion = (data: Omit<SafetySuggestion, 'id' | 'createdAt' | 'likes' | 'commentsCount'>): SafetySuggestion => {
    const nextNum = 35 + suggestions.length + 1;
    const newId = `SUG-2026-${String(nextNum).padStart(5, '0')}`;
    const newSug: SafetySuggestion = {
      ...data,
      id: newId,
      likes: 1,
      hasLiked: true,
      commentsCount: 0,
      createdAt: new Date().toISOString(),
    };
    setSuggestions((prev) => [newSug, ...prev]);
    addAuditLog('SUBMIT_SAFETY_IDEA', 'SafetySuggestion', newId, `Submitted idea: ${data.title}`);
    showToast('success', 'Safety Idea Submitted', 'Your suggestion has been submitted to the HSE continuous improvement committee.');
    return newSug;
  };

  const likeSuggestion = (id: string) => {
    setSuggestions((prev) =>
      prev.map((s) => {
        if (s.id === id) {
          const already = s.hasLiked;
          return {
            ...s,
            likes: already ? s.likes - 1 : s.likes + 1,
            hasLiked: !already,
          };
        }
        return s;
      })
    );
  };

  const updateSuggestionStatus = (id: string, status: 'SUBMITTED' | 'UNDER_REVIEW' | 'IMPLEMENTED' | 'REJECTED') => {
    setSuggestions((prev) =>
      prev.map((s) => (s.id === id ? { ...s, status } : s))
    );
    showToast('info', 'Idea Status Updated', `Suggestion status changed to ${status}.`);
  };

  // Checklists
  const recordChecklistSubmission = (submission: Omit<ChecklistSubmission, 'id' | 'submittedAt'>): ChecklistSubmission => {
    const newId = `CHK-SUB-${Date.now()}`;
    const sub: ChecklistSubmission = {
      ...submission,
      id: newId,
      submittedAt: new Date().toISOString(),
    };

    // If any items failed, auto-create CAPA
    if (submission.failedItemsCount > 0) {
      const capaId = `CA-2026-${String(320 + correctiveActions.length + 1).padStart(5, '0')}`;
      const failedQuestions = submission.responses
        .filter((r) => r.status === 'FAIL')
        .map((r) => r.question)
        .join('; ');

      const autoCapa: CorrectiveAction = {
        id: capaId,
        sourceType: 'CHECKLIST',
        sourceReferenceId: newId,
        issueDescription: `Failed pre-shift inspection in ${submission.workArea}: ${failedQuestions}`,
        riskLevel: 'HIGH',
        actionRequired: 'Immediately resolve failed safety checklist items before machine operation.',
        responsiblePerson: 'Area Line Supervisor',
        department: submission.department,
        dueDate: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        status: 'OPEN',
        createdAt: new Date().toISOString(),
      };
      setCorrectiveActions((prev) => [autoCapa, ...prev]);
      sub.autoGeneratedCapaId = capaId;

      showToast('warning', 'Checklist Failed - CAPA Generated', `Deficiency detected! Corrective Action ${capaId} auto-generated.`);
    } else {
      showToast('success', 'Checklist Completed 100% Pass', 'All safety verification checks passed successfully.');
    }

    setChecklistSubmissions((prev) => [sub, ...prev]);
    addAuditLog('SUBMIT_SAFETY_CHECKLIST', 'ChecklistSubmission', newId, `Submitted ${submission.templateTitle} (${submission.failedItemsCount} fails)`);
    return sub;
  };

  // Training
  const completeTrainingQuiz = (courseId: string, score: number) => {
    const certId = `CERT-TC-${Math.floor(1000 + Math.random() * 9000)}`;
    setTrainingProgress((prev) => ({
      ...prev,
      [courseId]: {
        courseId,
        completed: score >= 66,
        score,
        completedAt: new Date().toISOString(),
        certificateId: score >= 66 ? certId : undefined,
      },
    }));

    if (score >= 66) {
      showToast('success', 'Training Completed & Certified', `Score: ${score}%. Certificate ${certId} issued.`);
    } else {
      showToast('error', 'Quiz Score Below Passing', `Score: ${score}%. Please review course modules and retry.`);
    }
  };

  // Notifications
  const markNotificationRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  // KPI Computations
  const kpiMetrics = useMemo(() => {
    const openHazards = hazards.filter((h) => h.status === 'OPEN' || h.status === 'IN_PROGRESS').length;
    const highRiskHazards = hazards.filter((h) => (h.riskLevel === 'HIGH' || h.riskLevel === 'CRITICAL') && h.status !== 'CLOSED').length;
    const nearMissCount = nearMisses.filter((nm) => nm.status !== 'CLOSED').length;
    const openActions = correctiveActions.filter((c) => c.status === 'OPEN' || c.status === 'IN_PROGRESS' || c.status === 'OVERDUE').length;
    const overdueActions = correctiveActions.filter((c) => c.status === 'OVERDUE' || (c.status !== 'CLOSED' && new Date(c.dueDate) < new Date())).length;
    const safeObs = observations.filter((o) => o.type === 'SAFE_ACT' || o.type === 'SAFE_CONDITION').length;
    const totalObs = observations.length || 1;
    const safeBehaviorRate = Math.round((safeObs / totalObs) * 100);
    const stopWorkActive = stopWorkReports.filter((s) => s.status !== 'CLOSED' && s.status !== 'RESTARTED').length;

    return {
      openHazards,
      highRiskHazards,
      nearMisses: nearMissCount,
      openActions,
      overdueActions,
      safetyObservations: observations.length,
      trainingDue: 3, // demo metric
      criticalControlsRequiringAttention: highRiskHazards + stopWorkActive,
      safeBehaviorRate,
      stopWorkActive,
    };
  }, [hazards, nearMisses, correctiveActions, observations, stopWorkReports]);

  return (
    <SafetyDataContext.Provider
      value={{
        hazards,
        nearMisses,
        incidents,
        stopWorkReports,
        riskAssessments,
        correctiveActions,
        observations,
        suggestions,
        trainingCourses,
        trainingProgress,
        checklistSubmissions,
        emergencyContacts,
        factoryZones,
        auditLogs,
        notifications,
        toasts,
        addHazard,
        updateHazardStatus,
        addNearMiss,
        advanceNearMissStage,
        addIncident,
        advanceIncidentStage,
        addStopWork,
        updateStopWorkStatus,
        addRiskAssessment,
        updateRiskAssessmentStatus,
        addCorrectiveAction,
        updateCAPAStatus,
        addObservation,
        addSuggestion,
        likeSuggestion,
        updateSuggestionStatus,
        recordChecklistSubmission,
        completeTrainingQuiz,
        markNotificationRead,
        markAllNotificationsRead,
        showToast,
        removeToast,
        kpiMetrics,
      }}
    >
      {children}
    </SafetyDataContext.Provider>
  );
};

export const useSafetyData = () => {
  const context = useContext(SafetyDataContext);
  if (!context) {
    throw new Error('useSafetyData must be used within a SafetyDataProvider');
  }
  return context;
};
