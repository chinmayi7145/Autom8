import { createContext, useContext } from 'react';
import type { ResumeAnalysis } from '../types';

interface AnalysisContextType {
  analysisResult: ResumeAnalysis | null;
  setAnalysisResult: (result: ResumeAnalysis | null) => void;
  hasJobDescription: boolean;
  setHasJobDescription: (value: boolean) => void;
  fileName: string | null;
  setFileName: (name: string | null) => void;
}

export const AnalysisContext = createContext<AnalysisContextType>({
  analysisResult: null,
  setAnalysisResult: () => {},
  hasJobDescription: false,
  setHasJobDescription: () => {},
  fileName: null,
  setFileName: () => {},
});

export function useAnalysis() {
  const context = useContext(AnalysisContext);
  if (!context) {
    throw new Error('useAnalysis must be used within an AnalysisProvider');
  }
  return context;
}
