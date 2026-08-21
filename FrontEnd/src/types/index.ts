// ============================================================
// ResumeIQ — TypeScript Types & Interfaces
// Structured to mirror future n8n webhook API responses
// ============================================================

export interface ProfileData {
  name: string;
  title: string;
  yearsOfExperience: number;
  email: string;
  phone: string;
  location: string;
  topSkills: string[];
}

export interface ScoreMetric {
  label: string;
  score: number;
  maxScore: number;
  description: string;
}

export interface Strength {
  id: string;
  title: string;
  description: string;
}

export interface Improvement {
  id: string;
  title: string;
  description: string;
  suggestion: string;
}

export interface ATSCheckItem {
  id: string;
  label: string;
  status: 'pass' | 'warning' | 'fail';
}

export interface Recommendation {
  id: string;
  order: number;
  text: string;
}

export interface ScoreExplanationItem {
  id: string;
  category: string;
  explanation: string;
}

export interface MissingKeyword {
  id: string;
  keyword: string;
}

export interface ResumeAnalysis {
  id: string;
  fileName: string;
  fileSize: string;
  analysisDate: string;
  overallScore: number;
  overallLabel: string;
  overallDescription: string;
  scoreBreakdown: ScoreMetric[];
  profile: ProfileData;
  resumeSummary: string;
  strengths: Strength[];
  improvements: Improvement[];
  missingKeywords: MissingKeyword[];
  atsScore: number;
  atsChecks: ATSCheckItem[];
  atsDescription: string;
  recommendations: Recommendation[];
  scoreExplanations: ScoreExplanationItem[];
  hasJobDescription: boolean;
  jobDescriptionTitle?: string;
}

export interface HistoryEntry {
  id: string;
  fileName: string;
  date: string;
  overallScore: number;
  jobDescription: string | null;
  status: 'completed' | 'processing' | 'failed';
}

export type CandidateStatus = 'shortlisted' | 'pending' | 'rejected';

export interface Candidate {
  id: string;
  name: string;
  email: string;
  phone: string;
  overallScore: number;
  skillsMatch: number;
  experienceMatch: number;
  atsScore: number;
  topSkills: string[];
  status: CandidateStatus;
  fileName: string;
  analysisDate: string;
  // Full analysis data for detail view
  analysis?: ResumeAnalysis;
}

export interface JobDescriptionData {
  title: string;
  skills: string[];
  experience: string;
  location: string;
  description: string;
}

export interface RecruiterData {
  jobDescription: JobDescriptionData;
  candidates: Candidate[];
}

// File validation
export type AllowedFileType = 'application/pdf' | 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' | 'text/plain';

export interface FileValidationResult {
  valid: boolean;
  error?: string;
}

// Upload state
export interface UploadState {
  file: File | null;
  jobDescription: string;
  hasJobDescription: boolean;
}

// Analysis step for loading page
export interface AnalysisStep {
  id: string;
  label: string;
  status: 'pending' | 'active' | 'completed';
}
