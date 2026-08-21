// ============================================================
// ResumeIQ — API Service Layer (Hybrid Live n8n + Mock Fallback)
// ============================================================

import type { ResumeAnalysis, HistoryEntry, Candidate, RecruiterData } from '../types';
import { mockAnalysis, mockAnalysisNoJD, mockHistory, mockRecruiterData, mockCandidates } from '../data/mockData';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '';

/**
 * Analyze a resume file via live n8n webhook or fallback mock data.
 */
export async function analyzeResume(
  file: File,
  jobDescription?: string
): Promise<ResumeAnalysis> {
  if (API_BASE_URL) {
    try {
      const formData = new FormData();
      formData.append('file', file);
      if (jobDescription && jobDescription.trim()) {
        formData.append('jobDescription', jobDescription.trim());
      }

      const response = await fetch(`${API_BASE_URL}/analyze-resume`, {
        method: 'POST',
        body: formData,
      });

      if (response.ok) {
        const data = await response.json();
        return data as ResumeAnalysis;
      }
      console.warn('n8n webhook returned non-200 status, falling back to mock data:', response.status);
    } catch (err) {
      console.warn('Unable to connect to live n8n webhook, using mock data fallback:', err);
    }
  }

  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 800));

  // Return mock data based on whether JD was provided
  if (jobDescription && jobDescription.trim().length > 0) {
    return {
      ...mockAnalysis,
      fileName: file.name || 'uploaded_resume.pdf',
      analysisDate: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    };
  }
  return {
    ...mockAnalysisNoJD,
    fileName: file.name || 'uploaded_resume.pdf',
    analysisDate: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
  };
}

/**
 * Fetch analysis history.
 */
export async function getAnalysisHistory(): Promise<HistoryEntry[]> {
  if (API_BASE_URL) {
    try {
      const res = await fetch(`${API_BASE_URL}/analysis-history`);
      if (res.ok) {
        return await res.json();
      }
    } catch (err) {
      console.warn('Failed to fetch live history from n8n, using mock data:', err);
    }
  }

  await new Promise((resolve) => setTimeout(resolve, 300));
  return [...mockHistory];
}

/**
 * Fetch a specific analysis by ID.
 */
export async function getAnalysisById(id: string): Promise<ResumeAnalysis | null> {
  if (API_BASE_URL) {
    try {
      const res = await fetch(`${API_BASE_URL}/analysis/${id}`);
      if (res.ok) {
        return await res.json();
      }
    } catch (err) {
      console.warn('Failed to fetch analysis by ID from n8n:', err);
    }
  }

  await new Promise((resolve) => setTimeout(resolve, 300));

  if (id === 'analysis-001') return { ...mockAnalysis };
  if (id === 'analysis-002') return { ...mockAnalysisNoJD };

  return {
    ...mockAnalysis,
    id,
    hasJobDescription: false,
    missingKeywords: [],
  };
}

/**
 * Fetch recruiter data (job description + candidates).
 */
export async function getRecruiterData(): Promise<RecruiterData> {
  await new Promise((resolve) => setTimeout(resolve, 300));
  return { ...mockRecruiterData };
}

/**
 * Fetch all candidates.
 */
export async function getCandidates(): Promise<Candidate[]> {
  await new Promise((resolve) => setTimeout(resolve, 300));
  return [...mockCandidates];
}

/**
 * Fetch a specific candidate by ID.
 */
export async function getCandidate(id: string): Promise<Candidate | null> {
  await new Promise((resolve) => setTimeout(resolve, 300));
  return mockCandidates.find((c) => c.id === id) || null;
}

/**
 * Update a candidate's status.
 */
export async function updateCandidateStatus(
  id: string,
  status: 'shortlisted' | 'pending' | 'rejected'
): Promise<Candidate | null> {
  await new Promise((resolve) => setTimeout(resolve, 200));
  const candidate = mockCandidates.find((c) => c.id === id);
  if (candidate) {
    candidate.status = status;
    return { ...candidate };
  }
  return null;
}

/**
 * Export candidates as a downloadable CSV file.
 */
export async function exportCandidatesCSV(candidatesList?: Candidate[]): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 200));
  const list = candidatesList && candidatesList.length > 0 ? candidatesList : mockCandidates;
  
  const headers = ['Rank', 'Name', 'Overall Score', 'Skills Score', 'Experience Score', 'ATS Score', 'Status', 'Top Skills'];
  const rows = list.map((c, i) => [
    i + 1,
    `"${c.name}"`,
    c.overallScore,
    c.skillsMatch,
    c.experienceMatch,
    c.atsScore,
    c.status,
    `"${(c.topSkills || []).slice(0, 5).join('; ')}"`
  ]);

  const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', `ResumeIQ_Candidates_Ranked_${new Date().toISOString().slice(0,10)}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Download analysis report as PDF / Trigger printable document.
 */
export async function downloadReport(_analysisId: string): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 200));
  window.print();
}
