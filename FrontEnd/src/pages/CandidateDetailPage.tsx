import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, XCircle, Clock, FileText, Calendar, Mail, Phone } from 'lucide-react';
import ScoreCard from '../components/ScoreCard';
import ScoreBreakdown from '../components/ScoreBreakdown';
import ProfileCard from '../components/ProfileCard';
import ResumeSummary from '../components/ResumeSummary';
import StrengthList from '../components/StrengthList';
import ImprovementList from '../components/ImprovementList';
import KeywordList from '../components/KeywordList';
import ATSCompatibility from '../components/ATSCompatibility';
import StatusBadge from '../components/StatusBadge';
import ErrorState from '../components/ErrorState';
import { getCandidate, updateCandidateStatus } from '../services/api';
import { useToast } from '../hooks/useToast';
import type { Candidate, CandidateStatus } from '../types';

export default function CandidateDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [candidate, setCandidate] = useState<Candidate | null>(null);
  const [loading, setLoading] = useState(true);
  const [statusUpdating, setStatusUpdating] = useState(false);

  useEffect(() => {
    async function load() {
      if (!id) return;
      setLoading(true);
      const res = await getCandidate(id);
      setCandidate(res);
      setLoading(false);
    }
    load();
  }, [id]);

  const handleStatusChange = async (newStatus: CandidateStatus) => {
    if (!candidate) return;
    setStatusUpdating(true);
    const updated = await updateCandidateStatus(candidate.id, newStatus);
    if (updated) {
      setCandidate((prev) => (prev ? { ...prev, status: newStatus } : null));
      const statusLabel = newStatus === 'shortlisted' ? 'Shortlisted' : newStatus === 'pending' ? 'Marked as Pending' : 'Rejected';
      toast(`${candidate.name} ${statusLabel}`, newStatus === 'shortlisted' ? 'success' : newStatus === 'pending' ? 'warning' : 'info');
    }
    setStatusUpdating(false);
  };

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-16 text-center">
        <div className="inline-block w-8 h-8 border-3 border-indigo-600 border-t-transparent rounded-full animate-spin mb-3" />
        <p className="text-sm text-slate-500 font-medium">Loading candidate profile...</p>
      </div>
    );
  }

  if (!candidate || !candidate.analysis) {
    return (
      <div className="max-w-md mx-auto px-4 py-16">
        <ErrorState
          title="Candidate not found"
          message="The requested candidate record could not be found."
          onRetry={() => navigate('/recruiter')}
        />
      </div>
    );
  }

  const analysis = candidate.analysis;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fade-in">
      {/* Back button */}
      <div>
        <button
          onClick={() => navigate('/recruiter')}
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 hover:text-slate-900 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Candidate Pipeline</span>
        </button>
      </div>

      {/* Recruiter Header Bar with Candidate Controls */}
      <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              {candidate.name}
            </h1>
            <StatusBadge status={candidate.status} />
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
            <span className="flex items-center gap-1 font-medium text-slate-700">
              <FileText className="w-3.5 h-3.5 text-slate-400" />
              {candidate.fileName}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Mail className="w-3.5 h-3.5 text-slate-400" />
              {candidate.email}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Phone className="w-3.5 h-3.5 text-slate-400" />
              {candidate.phone}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-slate-400" />
              {candidate.analysisDate}
            </span>
          </div>
        </div>

        {/* Recruiter Action Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => handleStatusChange('shortlisted')}
            disabled={statusUpdating || candidate.status === 'shortlisted'}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold border transition-all ${
              candidate.status === 'shortlisted'
                ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                : 'bg-white hover:bg-emerald-50 text-emerald-700 border-emerald-200'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Shortlist</span>
          </button>

          <button
            onClick={() => handleStatusChange('pending')}
            disabled={statusUpdating || candidate.status === 'pending'}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold border transition-all ${
              candidate.status === 'pending'
                ? 'bg-amber-500 text-white border-amber-500 shadow-xs'
                : 'bg-white hover:bg-amber-50 text-amber-700 border-amber-200'
            }`}
          >
            <Clock className="w-4 h-4" />
            <span>Mark Pending</span>
          </button>

          <button
            onClick={() => handleStatusChange('rejected')}
            disabled={statusUpdating || candidate.status === 'rejected'}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold border transition-all ${
              candidate.status === 'rejected'
                ? 'bg-slate-700 text-white border-slate-700 shadow-xs'
                : 'bg-white hover:bg-red-50 text-red-600 border-red-200'
            }`}
          >
            <XCircle className="w-4 h-4" />
            <span>Reject</span>
          </button>
        </div>
      </div>

      {/* Prominent Score Card */}
      <ScoreCard
        score={candidate.overallScore}
        label={analysis.overallLabel}
        description={analysis.overallDescription}
      />

      {/* Score Breakdown & Extracted Profile */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7">
          <ScoreBreakdown metrics={analysis.scoreBreakdown} />
        </div>
        <div className="lg:col-span-5">
          <ProfileCard profile={analysis.profile} />
        </div>
      </div>

      {/* Resume Summary */}
      <ResumeSummary summary={analysis.resumeSummary} />

      {/* Strengths & Improvements */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <StrengthList strengths={analysis.strengths} />
        <ImprovementList improvements={analysis.improvements} />
      </div>

      {/* Missing Keywords */}
      {analysis.missingKeywords && analysis.missingKeywords.length > 0 && (
        <KeywordList keywords={analysis.missingKeywords} />
      )}

      {/* ATS Compatibility */}
      <ATSCompatibility
        score={analysis.atsScore}
        checks={analysis.atsChecks}
        description={analysis.atsDescription}
      />
    </div>
  );
}
