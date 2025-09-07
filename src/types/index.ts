// User and Organization Types
export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  avatar?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Organization {
  id: string;
  name: string;
  logo?: string;
  domain?: string;
  settings: OrganizationSettings;
  createdAt: Date;
  updatedAt: Date;
}

export interface OrganizationSettings {
  branding: {
    logo?: string;
    primaryColor: string;
    secondaryColor: string;
  };
  domain?: string;
  privacy: {
    retentionPolicy: number; // days
    consentRequired: boolean;
  };
  language: string;
  timezone: string;
}

export enum UserRole {
  SUPER_ADMIN = 'SUPER_ADMIN',
  ADMIN = 'ADMIN',
  MEMBER = 'MEMBER'
}

export interface Membership {
  id: string;
  userId: string;
  organizationId: string;
  role: UserRole;
  createdAt: Date;
  updatedAt: Date;
}

// Interview Types
export interface InterviewTemplate {
  id: string;
  name: string;
  description?: string;
  duration: number; // minutes
  language: string;
  questions: Question[];
  evaluationCriteria: EvaluationCriteria[];
  organizationId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Question {
  id: string;
  text: string;
  type: QuestionType;
  order: number;
  timeLimit?: number; // seconds
  required: boolean;
}

export enum QuestionType {
  TEXT = 'TEXT',
  MULTIPLE_CHOICE = 'MULTIPLE_CHOICE',
  VIDEO = 'VIDEO',
  AUDIO = 'AUDIO'
}

export interface EvaluationCriteria {
  id: string;
  name: string;
  description: string;
  weight: number; // 0-100
  rubric: RubricItem[];
}

export interface RubricItem {
  id: string;
  score: number;
  description: string;
  evidence: string[];
}

export interface InterviewSession {
  id: string;
  templateId: string;
  candidateId: string;
  status: InterviewStatus;
  mode: InterviewMode;
  duration: number;
  language: string;
  attempts: number;
  startedAt?: Date;
  completedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export enum InterviewStatus {
  PENDING = 'PENDING',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
  EXPIRED = 'EXPIRED'
}

export enum InterviewMode {
  REAL = 'REAL',
  PRACTICE = 'PRACTICE'
}

// Candidate Types
export interface Candidate {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  resume?: string;
  linkedIn?: string;
  portfolio?: string;
  createdAt: Date;
  updatedAt: Date;
  applications?: Application[];
}

export interface Application {
  id: string;
  candidateId: string;
  jobId: string;
  status: ApplicationStatus;
  appliedAt: Date;
  interviewSessions: InterviewSession[];
  jobTitle?: string;
  interviewScore?: number;
}

export enum ApplicationStatus {
  APPLIED = 'APPLIED',
  SCREENING = 'SCREENING',
  INTERVIEWED = 'INTERVIEWED',
  REJECTED = 'REJECTED',
  HIRED = 'HIRED'
}

// Scoring and Assessment Types
export interface Scorecard {
  id: string;
  sessionId: string;
  overallScore: number;
  dimensionScores: DimensionScore[];
  evidence: Evidence[];
  confidence: number;
  verdict: Verdict;
  createdAt: Date;
  updatedAt: Date;
}

export interface DimensionScore {
  criteriaId: string;
  score: number;
  maxScore: number;
  evidence: Evidence[];
  confidence: number;
}

export interface Evidence {
  id: string;
  type: EvidenceType;
  content: string;
  timestamp?: number; // seconds
  confidence: number;
  description: string;
}

export enum EvidenceType {
  VIDEO_SEGMENT = 'VIDEO_SEGMENT',
  TRANSCRIPT = 'TRANSCRIPT',
  BEHAVIOR = 'BEHAVIOR',
  RESPONSE = 'RESPONSE'
}

export enum Verdict {
  STRONG_HIRE = 'STRONG_HIRE',
  HIRE = 'HIRE',
  NO_HIRE = 'NO_HIRE',
  STRONG_NO_HIRE = 'STRONG_NO_HIRE'
}

// Job Types
export interface Job {
  id: string;
  title: string;
  description: string;
  requirements: string[];
  location?: string;
  salaryRange?: {
    min: number;
    max: number;
    currency: string;
  };
  organizationId: string;
  status: JobStatus;
  createdAt: Date;
  updatedAt: Date;
}

export enum JobStatus {
  DRAFT = 'DRAFT',
  ACTIVE = 'ACTIVE',
  PAUSED = 'PAUSED',
  CLOSED = 'CLOSED'
}

// UI State Types
export interface AppState {
  user: User | null;
  currentOrganization: Organization | null;
  organizations: Organization[];
  isLoading: boolean;
  error: string | null;
}

export interface InterviewState {
  currentSession: InterviewSession | null;
  isRecording: boolean;
  isPaused: boolean;
  timeRemaining: number;
  currentQuestion: Question | null;
  answers: Answer[];
}

export interface Answer {
  questionId: string;
  content: string;
  type: AnswerType;
  timestamp: number;
  duration?: number;
}

export enum AnswerType {
  TEXT = 'TEXT',
  VIDEO = 'VIDEO',
  AUDIO = 'AUDIO'
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  hasNext: boolean;
  hasPrev: boolean;
}
