import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Sparkles, Shield, Cpu } from 'lucide-react';
import AnalysisProgress from '../components/AnalysisProgress';
import type { AnalysisStep } from '../types';
import { useAnalysis } from '../hooks/useAnalysis';
import { analyzeResume } from '../services/api';

const initialSteps: AnalysisStep[] = [
  { id: 'upload', label: 'Resume uploaded', status: 'completed' },
  { id: 'extract', label: 'Extracting resume information', status: 'active' },
  { id: 'analyze', label: 'Analyzing skills and experience', status: 'pending' },
  { id: 'ats', label: 'Checking ATS compatibility', status: 'pending' },
  { id: 'recommend', label: 'Generating recommendations', status: 'pending' },
];

export default function AnalyzingPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { setAnalysisResult } = useAnalysis();
  const [steps, setSteps] = useState<AnalysisStep[]>(initialSteps);
  const [progressPercent, setProgressPercent] = useState(20);

  const stateData = location.state as {
    fileName?: string;
    hasJobDescription?: boolean;
    jobDescription?: string;
  } | null;

  useEffect(() => {
    // Sequence the mock analysis steps with realistic step intervals
    const timers: ReturnType<typeof setTimeout>[] = [];

    // Step 2 -> Step 3
    timers.push(
      setTimeout(() => {
        setSteps([
          { id: 'upload', label: 'Resume uploaded', status: 'completed' },
          { id: 'extract', label: 'Extracting resume information', status: 'completed' },
          { id: 'analyze', label: 'Analyzing skills and experience', status: 'active' },
          { id: 'ats', label: 'Checking ATS compatibility', status: 'pending' },
          { id: 'recommend', label: 'Generating recommendations', status: 'pending' },
        ]);
        setProgressPercent(45);
      }, 1200)
    );

    // Step 3 -> Step 4
    timers.push(
      setTimeout(() => {
        setSteps([
          { id: 'upload', label: 'Resume uploaded', status: 'completed' },
          { id: 'extract', label: 'Extracting resume information', status: 'completed' },
          { id: 'analyze', label: 'Analyzing skills and experience', status: 'completed' },
          { id: 'ats', label: 'Checking ATS compatibility', status: 'active' },
          { id: 'recommend', label: 'Generating recommendations', status: 'pending' },
        ]);
        setProgressPercent(70);
      }, 2400)
    );

    // Step 4 -> Step 5
    timers.push(
      setTimeout(() => {
        setSteps([
          { id: 'upload', label: 'Resume uploaded', status: 'completed' },
          { id: 'extract', label: 'Extracting resume information', status: 'completed' },
          { id: 'analyze', label: 'Analyzing skills and experience', status: 'completed' },
          { id: 'ats', label: 'Checking ATS compatibility', status: 'completed' },
          { id: 'recommend', label: 'Generating recommendations', status: 'active' },
        ]);
        setProgressPercent(90);
      }, 3600)
    );

    // Complete all & navigate to /results
    timers.push(
      setTimeout(async () => {
        setSteps((prev) =>
          prev.map((s) => ({ ...s, status: 'completed' as const }))
        );
        setProgressPercent(100);

        // Fetch mock analysis payload from service layer
        const dummyFile = new File([''], stateData?.fileName || 'Resume.pdf', {
          type: 'application/pdf',
        });
        const result = await analyzeResume(dummyFile, stateData?.jobDescription);
        if (stateData?.fileName) {
          result.fileName = stateData.fileName;
        }
        setAnalysisResult(result);

        // Transition to results
        setTimeout(() => {
          navigate('/results', { replace: true });
        }, 500);
      }, 4800)
    );

    return () => {
      timers.forEach(clearTimeout);
    };
  }, [navigate, setAnalysisResult, stateData]);

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-8 animate-fade-in">
      {/* Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-100 mb-2">
          <Cpu className="w-6 h-6 text-indigo-600 animate-pulse-soft" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Analyzing your resume...
        </h1>
        <p className="text-sm text-slate-500 max-w-md mx-auto">
          This usually takes 15–30 seconds.
        </p>
      </div>

      {/* Progress Bar Container */}
      <div className="bg-white rounded-3xl border border-slate-100 p-6 sm:p-8 shadow-sm space-y-6">
        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-xs font-semibold text-slate-600">
            <span>Analysis Progress</span>
            <span className="text-indigo-600">{progressPercent}%</span>
          </div>
          <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Steps List */}
        <AnalysisProgress steps={steps} />
      </div>

      {/* Trust Notice */}
      <div className="flex items-center justify-center gap-2 text-xs text-slate-400 text-center">
        <Shield className="w-4 h-4 text-slate-400 flex-shrink-0" />
        <span>Your resume is being reviewed against industry-friendly resume standards.</span>
      </div>
    </div>
  );
}
