/**
 * SAFETY360 - Domain Type Definitions
 * Digital Safety Management & Workforce Engagement Platform
 */

export type UserRole = 'employee' | 'supervisor' | 'safety_officer' | 'hse_manager' | 'admin';

export interface User {
  id: string;
  name: string;
  employeeId: string;
  role: UserRole;
  department: string;
  title?: string;
  email: string;
  avatar?: string;
  phone?: string;
  plantLocation: string;
  isDemo?: boolean;
}

export type CriticalControlStandard = {
  id: string;
  title: string;
  category: string;
  objective: string;
  mandatoryRequirements: string[];
  verificationProtocol: string;
};

export type SafetyKaizen = SafetySuggestion;
export type IncidentType = IncidentClassification;

export type RiskLevel = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

export type HazardCategory =
  | 'Machine Safety'
  | 'Vehicle / Forklift'
  | 'Hand Safety'
  | 'Ergonomics'
  | 'Electrical'
  | 'Fire'
  | 'Chemical'
  | 'Slip / Trip / Fall'
  | 'Lifting & Rigging'
  | 'Work at Height'
  | 'Confined Space'
  | 'Hot Work'
  | 'Lockout / Tagout'
  | 'PPE'
  | 'Contractor Safety'
  | 'Environmental'
  | 'Other';

export type HazardStatus = 'OPEN' | 'IN_PROGRESS' | 'PENDING_VERIFICATION' | 'CLOSED';

export interface HazardReport {
  id: string; // e.g. HZ-2026-00421
  title: string;
  workArea: string;
  department: string;
  exactLocation: string;
  category: HazardCategory;
  description: string;
  potentialConsequence: string;
  existingControl: string;
  immediateActionTaken: string;
  riskLevel: RiskLevel;
  status: HazardStatus;
  photoUrl?: string;
  videoUrl?: string;
  reportedBy: string;
  reporterRole: UserRole;
  isAnonymous: boolean;
  assignedTo?: string;
  correctiveActionId?: string;
  createdAt: string;
  updatedAt: string;
  closedAt?: string;
}

export type NearMissStatus =
  | 'SUBMITTED'
  | 'REPORTED'
  | 'LOGGED'
  | 'UNDER_REVIEW'
  | 'TRIAGE'
  | 'INVESTIGATION'
  | 'INVESTIGATION_IN_PROGRESS'
  | 'ROOT_CAUSE'
  | 'CORRECTIVE_ACTION'
  | 'ACTION_ASSIGNED'
  | 'VERIFICATION'
  | 'CLOSED';

export interface NearMissReport {
  id: string; // e.g. NM-2026-00182
  title: string;
  department: string;
  location: string;
  category: HazardCategory;
  description: string;
  whatHappened: string;
  potentialConsequence: string;
  immediateAction: string;
  witnesses?: string;
  photoUrl?: string;
  riskRating: RiskLevel;
  status: NearMissStatus;
  reportedBy: string;
  isAnonymous: boolean;
  investigator?: string;
  rootCauseNotes?: string;
  correctiveAction?: string;
  createdAt: string;
  updatedAt: string;
}

export type IncidentClassification =
  | 'First Aid'
  | 'Medical Treatment'
  | 'Lost Time Injury'
  | 'Property Damage'
  | 'Environmental Incident'
  | 'Fire'
  | 'Vehicle Incident'
  | 'Process Safety Event'
  | 'Other';

export type IncidentStage =
  | 'REPORT'
  | 'SECURE'
  | 'RESPOND'
  | 'RESPONSE_AND_SECURED'
  | 'MEDICAL_ATTENTION'
  | 'INVESTIGATE'
  | 'INVESTIGATION'
  | 'ROOT_CAUSE'
  | 'CORRECTIVE_ACTION'
  | 'CORRECTIVE_ACTIONS_ASSIGNED'
  | 'VERIFY'
  | 'CLOSE'
  | 'CLOSED_AND_ALERT_PUBLISHED'
  | 'LESSON_LEARNED';

export interface IncidentReport {
  id: string; // e.g. IN-2026-00049
  title: string;
  classification?: IncidentClassification;
  type?: string;
  department: string;
  exactLocation?: string;
  workArea?: string;
  dateTime?: string;
  description: string;
  severity?: RiskLevel;
  stage: IncidentStage;
  injuredPersonsCount?: number;
  injuryDetails?: string;
  treatmentProvided?: string;
  immediateContainment?: string;
  leadInvestigator?: string;
  rootCauseSummary?: string;
  lessonLearned?: string;
  photoUrl?: string;
  reportedBy: string;
  createdAt: string;
  updatedAt: string;
}

export type StopWorkStatus =
  | 'SUBMITTED'
  | 'UNDER_REVIEW'
  | 'SUPERVISOR_REVIEW'
  | 'CONTROLS_APPLIED'
  | 'CONTROL_IMPLEMENTED'
  | 'RESTARTED'
  | 'CLOSED';

export interface StopWorkReport {
  id: string; // e.g. SW-2026-00015
  location: string;
  department: string;
  workActivity: string;
  hazardIdentified: string;
  whyWorkWasStopped: string;
  immediateRisk: RiskLevel;
  photoUrl?: string;
  reportedBy: string;
  isAnonymous: boolean;
  status: StopWorkStatus;
  supervisorReviewedBy?: string;
  safetyOfficerReviewedBy?: string;
  controlImplemented?: string;
  workRestartedAt?: string;
  learningShared?: string;
  createdAt: string;
  updatedAt: string;
}

export interface RiskAssessmentItem {
  id: string;
  activityOrArea: string;
  hazard: string;
  cause: string;
  consequence: string;
  existingControls: string;
  likelihood: number; // 1 to 5
  severity: number; // 1 to 5
  riskScore: number; // likelihood * severity
  riskBand: RiskLevel;
  hierarchyControlApplied: 'Elimination' | 'Substitution' | 'Engineering Control' | 'Administrative Control' | 'PPE';
  additionalControls: string;
  residualLikelihood: number;
  residualSeverity: number;
  residualRiskScore: number;
  residualRiskBand: RiskLevel;
  responsiblePerson: string;
  department: string;
  dueDate: string;
  reviewStatus: 'Approved' | 'Draft' | 'Needs Review';
}

export type CAPAStatus = 'OPEN' | 'IN_PROGRESS' | 'PENDING_VERIFICATION' | 'CLOSED' | 'OVERDUE';

export interface CorrectiveAction {
  id: string; // e.g. CA-2026-00312
  sourceType: 'HAZARD' | 'NEAR_MISS' | 'INCIDENT' | 'CHECKLIST' | 'AUDIT' | 'STOP_WORK';
  sourceReferenceId: string;
  issueDescription: string;
  riskLevel: RiskLevel;
  actionRequired: string;
  responsiblePerson: string;
  department: string;
  dueDate: string;
  status: CAPAStatus;
  evidencePhotoUrl?: string;
  evidenceNotes?: string;
  verificationOfficer?: string;
  verifiedAt?: string;
  closureDate?: string;
  createdAt: string;
}

export type ObservationType = 'SAFE_ACT' | 'UNSAFE_ACT' | 'SAFE_CONDITION' | 'UNSAFE_CONDITION';

export interface SafetyObservation {
  id: string;
  type: ObservationType;
  department: string;
  location: string;
  activity: string;
  observationDetails: string;
  immediateIntervention: string;
  recommendation: string;
  photoUrl?: string;
  observerName: string;
  isAnonymous: boolean;
  createdAt: string;
}

export interface SafetySuggestion {
  id: string;
  title: string;
  problem: string;
  suggestedSolution: string;
  expectedBenefit: string;
  department: string;
  submittedBy: string;
  photoUrl?: string;
  likes: number;
  hasLiked?: boolean;
  status: 'SUBMITTED' | 'UNDER_REVIEW' | 'UNDER_EVALUATION' | 'APPROVED_FOR_TRIAL' | 'IMPLEMENTED' | 'REJECTED';
  isIdeaOfTheMonth?: boolean;
  commentsCount: number;
  createdAt: string;
}

export interface TrainingCourse {
  id: string;
  title: string;
  category: string;
  description: string;
  durationMinutes: number;
  difficulty: 'Basic' | 'Intermediate' | 'Advanced';
  modulesCount: number;
  criticalRules: string[];
  thumbnailUrl?: string;
  isMandatory: boolean;
  complianceRate: number; // percentage
  quizQuestionsCount: number;
}

export interface QuizQuestion {
  id: string;
  courseId: string;
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}

export interface UserTrainingProgress {
  courseId: string;
  completed: boolean;
  score?: number;
  completedAt?: string;
  certificateId?: string;
}

export interface ChecklistItem {
  id: string;
  question: string;
  category: string;
  criticalItem?: boolean;
}

export interface ChecklistTemplate {
  id: string;
  title: string;
  description?: string;
  department: string;
  frequency: 'Pre-Shift' | 'Daily' | 'Weekly' | 'Monthly';
  items: ChecklistItem[];
}

export interface ChecklistResponseItem {
  itemId: string;
  question: string;
  status: 'PASS' | 'FAIL' | 'NA';
  comment?: string;
  photoUrl?: string;
}

export interface ChecklistSubmission {
  id: string;
  templateId: string;
  templateTitle: string;
  workArea: string;
  inspectorName: string;
  department: string;
  responses: ChecklistResponseItem[];
  failedItemsCount: number;
  autoGeneratedCapaId?: string;
  submittedAt: string;
}

export interface EmergencyContact {
  id: string;
  roleTitle: string;
  contactName: string;
  phoneNumber: string;
  alternateNumber?: string;
  location: string;
  department: string;
  isSiteEmergencyLead?: boolean;
}

export interface KnowledgeArticle {
  id: string;
  title: string;
  category: string;
  readTime: string;
  summary: string;
  whyItMatters: string;
  commonHazards: string[];
  criticalControls: string[];
  dos: string[];
  donts: string[];
  supervisorCheck: string[];
  relatedTrainingId?: string;
}

export interface FactoryMapZone {
  id: string;
  name: string;
  description: string;
  x: number; // percentage on map (0-100)
  y: number; // percentage on map (0-100)
  activeHazardsCount: number;
  riskStatus: 'NORMAL' | 'ELEVATED' | 'HIGH_ALERT';
  hazards: Array<{
    id: string;
    title: string;
    category: HazardCategory;
    risk: RiskLevel;
    status: HazardStatus;
  }>;
}

export interface AuditLogEntry {
  id: string;
  userName: string;
  userRole: UserRole;
  action: string;
  objectType: string;
  objectId: string;
  previousStatus?: string;
  newStatus?: string;
  details: string;
  timestamp: string;
}

export interface NotificationItem {
  id: string;
  type: 'CRITICAL_HAZARD' | 'STOP_WORK' | 'CAPA_OVERDUE' | 'INCIDENT_LOGGED' | 'TRAINING_DUE' | 'INFO';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  linkTab?: string;
}

export interface FiveWhyAnalysis {
  problem: string;
  why1: string;
  why2: string;
  why3: string;
  why4: string;
  why5: string;
  rootCause: string;
  correctiveAction: string;
}

export interface FishboneData {
  problem: string;
  man: string[];
  machine: string[];
  method: string[];
  material: string[];
  measurement: string[];
  environment: string[];
}
