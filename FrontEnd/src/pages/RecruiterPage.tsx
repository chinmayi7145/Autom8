import { useState, useEffect } from 'react';
import { Briefcase, MapPin, Clock, Users, FileCheck, Layers, Award } from 'lucide-react';
import CandidateTable from '../components/CandidateTable';
import SkillTags from '../components/SkillTags';
import EmptyState from '../components/EmptyState';
import ErrorState from '../components/ErrorState';
import CandidateCompareModal from '../components/CandidateCompareModal';
import { getRecruiterData } from '../services/api';
import type { RecruiterData } from '../types';

export default function RecruiterPage() {
  const [data, setData] = useState<RecruiterData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [compareModalOpen, setCompareModalOpen] = useState(false);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(false);
      const res = await getRecruiterData();
      setData(res);
    } catch (err) {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fade-in">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-purple-50 text-purple-700 text-xs font-semibold mb-2">
            <Layers className="w-3.5 h-3.5" />
            <span>Recruiter Workspace</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Recruiter Screening
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Compare multiple candidates against a target job description and screen applicants efficiently.
          </p>
        </div>

        {data && (
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => setCompareModalOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-xs transition-colors cursor-pointer"
            >
              <Award className="w-4 h-4" />
              <span>Compare Top Candidates</span>
            </button>

            <div className="flex items-center gap-3 bg-white px-4 py-2.5 rounded-2xl border border-slate-100 shadow-xs self-start sm:self-auto">
              <div className="w-8 h-8 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 font-bold text-xs">
                <Users className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs text-slate-400 font-medium leading-none">Screened Pool</p>
                <p className="text-sm font-bold text-slate-800 mt-0.5">
                  {data.candidates.length} Candidates
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {loading ? (
        <div className="bg-white rounded-2xl border border-slate-100 p-12 text-center shadow-xs">
          <div className="inline-block w-8 h-8 border-3 border-indigo-600 border-t-transparent rounded-full animate-spin mb-3" />
          <p className="text-sm font-medium text-slate-600">Loading screening pipeline...</p>
        </div>
      ) : error || !data ? (
        <ErrorState
          title="Failed to load recruiter screening"
          message="We could not fetch candidate pool data. Please try again."
          onRetry={fetchData}
        />
      ) : (
        <div className="space-y-6">
          {/* Active Job Description Card */}
          <div className="bg-white rounded-3xl border border-slate-100 p-6 sm:p-7 shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-indigo-600 text-white flex items-center justify-center flex-shrink-0 shadow-sm">
                  <Briefcase className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-800">{data.jobDescription.title}</h3>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 mt-0.5">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      {data.jobDescription.experience}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      {data.jobDescription.location}
                    </span>
                  </div>
                </div>
              </div>

              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold self-start sm:self-auto border border-emerald-100">
                <FileCheck className="w-3.5 h-3.5" />
                <span>Active Role</span>
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {data.jobDescription.description}
            </p>

            <div>
              <p className="text-xs font-semibold text-slate-700 mb-2">Required Skills:</p>
              <SkillTags skills={data.jobDescription.skills} />
            </div>
          </div>

          {/* Candidate Ranking & Table */}
          {data.candidates.length === 0 ? (
            <EmptyState
              icon={Users}
              title="No candidates yet"
              description="Upload resumes to start screening candidates against this job description."
              actionLabel="Upload Resumes"
              onAction={() => {}}
            />
          ) : (
            <CandidateTable candidates={data.candidates} />
          )}

          {/* Compare Modal */}
          <CandidateCompareModal
            candidates={data.candidates}
            isOpen={compareModalOpen}
            onClose={() => setCompareModalOpen(false)}
          />
        </div>
      )}
    </div>
  );
}
