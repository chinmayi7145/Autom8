import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Download, RotateCcw, Calendar, FileText, CheckCircle2, Sparkles, FileSpreadsheet } from 'lucide-react';
import ScoreCard from '../components/ScoreCard';
import ScoreBreakdown from '../components/ScoreBreakdown';
import ProfileCard from '../components/ProfileCard';
import ResumeSummary from '../components/ResumeSummary';
import StrengthList from '../components/StrengthList';
import ImprovementList from '../components/ImprovementList';
import KeywordList from '../components/KeywordList';
import ATSCompatibility from '../components/ATSCompatibility';
import RecommendationList from '../components/RecommendationList';
import ScoreExplanation from '../components/ScoreExplanation';
import ReportModal from '../components/ReportModal';
import { useAnalysis } from '../hooks/useAnalysis';
import { useToast } from '../hooks/useToast';
import { mockAnalysis } from '../data/mockData';
import { downloadReport } from '../services/api';

export default function ResultsPage() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { analysisResult, setAnalysisResult } = useAnalysis();
  const [downloading, setDownloading] = useState(false);
  const [reportModalOpen, setReportModalOpen] = useState(false);

  // If accessed directly without running analysis, fallback to default mockAnalysis
  const currentData = analysisResult || mockAnalysis;

  useEffect(() => {
    if (!analysisResult) {
      setAnalysisResult(mockAnalysis);
    }
  }, [analysisResult, setAnalysisResult]);

  const handleDownload = async () => {
    setDownloading(true);
    await downloadReport(currentData.id);
    setDownloading(false);
    setReportModalOpen(true);
    toast('Generated printable assessment report', 'success');
  };

  const handleAnalyzeAgain = () => {
    navigate('/');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fade-in">
      {/* Header Bar */}
      <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold mb-2">
            <Sparkles className="w-3 h-3" />
            <span>Analysis Complete</span>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Resume Analysis</h1>
          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 mt-1">
            <span className="flex items-center gap-1 font-medium text-slate-700">
              <FileText className="w-3.5 h-3.5 text-slate-400" />
              {currentData.fileName}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-slate-400" />
              {currentData.analysisDate}
            </span>
            {currentData.jobDescriptionTitle && (
              <>
                <span>•</span>
                <span className="px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-700 font-semibold">
                  Target: {currentData.jobDescriptionTitle}
                </span>
              </>
            )}
          </div>
        </div>

        {/* Top Actions */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={handleDownload}
            disabled={downloading}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 shadow-xs transition-all"
          >
            <Download className="w-4 h-4 text-slate-500" />
            <span>{downloading ? 'Preparing Report...' : 'Download Report'}</span>
          </button>

          <button
            onClick={handleAnalyzeAgain}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-slate-900 text-white hover:bg-slate-800 shadow-xs transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Analyze Again</span>
          </button>
        </div>
      </div>

      {/* Top Prominent Overall Score Card */}
      <ScoreCard
        score={currentData.overallScore}
        label={currentData.overallLabel}
        description={currentData.overallDescription}
      />

      {/* Grid: Score Breakdown (Charts) & Profile Extracted */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7">
          <ScoreBreakdown metrics={currentData.scoreBreakdown} />
        </div>
        <div className="lg:col-span-5">
          <ProfileCard profile={currentData.profile} />
        </div>
      </div>

      {/* AI Resume Summary */}
      <ResumeSummary summary={currentData.resumeSummary} />

      {/* Strengths & Areas to Improve 2-column Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <StrengthList strengths={currentData.strengths} />
        <ImprovementList improvements={currentData.improvements} />
      </div>

      {/* Missing Keywords (Conditional on JD) */}
      {currentData.hasJobDescription && currentData.missingKeywords.length > 0 && (
        <KeywordList keywords={currentData.missingKeywords} />
      )}

      {/* ATS Compatibility & Recommended Improvements */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ATSCompatibility
          score={currentData.atsScore}
          checks={currentData.atsChecks}
          description={currentData.atsDescription}
        />
        <RecommendationList recommendations={currentData.recommendations} />
      </div>

      {/* Why This Score? Transparency Accordions */}
      <ScoreExplanation explanations={currentData.scoreExplanations} />

      {/* Assessment Report Modal */}
      <ReportModal
        isOpen={reportModalOpen}
        onClose={() => setReportModalOpen(false)}
        analysis={currentData}
      />
    </div>
  );
}
