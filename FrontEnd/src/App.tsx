import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import UploadPage from './pages/UploadPage';
import AnalyzingPage from './pages/AnalyzingPage';
import ResultsPage from './pages/ResultsPage';
import HistoryPage from './pages/HistoryPage';
import RecruiterPage from './pages/RecruiterPage';
import CandidateDetailPage from './pages/CandidateDetailPage';
import { AnalysisContext } from './hooks/useAnalysis';
import type { ResumeAnalysis } from './types';

export default function App() {
  const [analysisResult, setAnalysisResult] = useState<ResumeAnalysis | null>(null);
  const [hasJobDescription, setHasJobDescription] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);

  return (
    <AnalysisContext.Provider
      value={{
        analysisResult,
        setAnalysisResult,
        hasJobDescription,
        setHasJobDescription,
        fileName,
        setFileName,
      }}
    >
      <BrowserRouter>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<UploadPage />} />
            <Route path="/analyzing" element={<AnalyzingPage />} />
            <Route path="/results" element={<ResultsPage />} />
            <Route path="/history" element={<HistoryPage />} />
            <Route path="/recruiter" element={<RecruiterPage />} />
            <Route path="/recruiter/candidate/:id" element={<CandidateDetailPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AnalysisContext.Provider>
  );
}
