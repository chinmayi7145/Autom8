import { X, CheckCircle2, Award, Zap, ShieldCheck } from 'lucide-react';
import type { Candidate } from '../types';
import StatusBadge from './StatusBadge';
import { getScoreColor } from '../utils/scoreHelpers';

interface CandidateCompareModalProps {
  candidates: Candidate[];
  isOpen: boolean;
  onClose: () => void;
}

export default function CandidateCompareModal({
  candidates,
  isOpen,
  onClose,
}: CandidateCompareModalProps) {
  if (!isOpen || candidates.length === 0) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in">
      <div className="bg-white w-full max-w-5xl rounded-3xl shadow-2xl border border-slate-100 flex flex-col max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold mb-1">
              <Award className="w-3.5 h-3.5" />
              <span>Head-to-Head Comparison</span>
            </div>
            <h2 className="text-xl font-extrabold text-slate-900">Candidate Evaluation Comparison</h2>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Comparison Grid */}
        <div className="p-6 overflow-y-auto space-y-6">
          <div className={`grid grid-cols-1 md:grid-cols-${Math.min(candidates.length, 3)} gap-6`}>
            {candidates.slice(0, 3).map((candidate, idx) => {
              const scoreColor = getScoreColor(candidate.overallScore);
              return (
                <div
                  key={candidate.id || idx}
                  className="bg-slate-50/70 rounded-2xl border border-slate-200/80 p-5 space-y-5 flex flex-col justify-between"
                >
                  {/* Candidate Header */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="w-7 h-7 rounded-lg bg-indigo-600 text-white font-bold text-xs flex items-center justify-center">
                        #{idx + 1}
                      </span>
                      <StatusBadge status={candidate.status} />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900">{candidate.name}</h3>
                    <p className="text-xs text-slate-500">{candidate.email}</p>
                  </div>

                  {/* Big Overall Score Circle */}
                  <div className="bg-white p-4 rounded-xl border border-slate-100 text-center shadow-2xs">
                    <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">Overall Match</p>
                    <div
                      className="text-4xl font-extrabold mt-1"
                      style={{ color: scoreColor }}
                    >
                      {candidate.overallScore}
                      <span className="text-lg font-medium text-slate-400">/100</span>
                    </div>
                  </div>

                  {/* Sub-scores metrics */}
                  <div className="space-y-2.5 bg-white p-4 rounded-xl border border-slate-100 text-xs">
                    <div className="flex justify-between items-center">
                      <span className="text-slate-500">Skills Match</span>
                      <span className="font-bold text-slate-800">{candidate.skillsMatch}%</span>
                    </div>
                    <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                      <div
                        className="bg-indigo-600 h-full rounded-full"
                        style={{ width: `${candidate.skillsMatch}%` }}
                      />
                    </div>

                    <div className="flex justify-between items-center pt-2">
                      <span className="text-slate-500">Experience Relevance</span>
                      <span className="font-bold text-slate-800">{candidate.experienceMatch}%</span>
                    </div>
                    <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                      <div
                        className="bg-blue-600 h-full rounded-full"
                        style={{ width: `${candidate.experienceMatch}%` }}
                      />
                    </div>

                    <div className="flex justify-between items-center pt-2">
                      <span className="text-slate-500">ATS Parsability</span>
                      <span className="font-bold text-slate-800">{candidate.atsScore}%</span>
                    </div>
                    <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                      <div
                        className="bg-emerald-600 h-full rounded-full"
                        style={{ width: `${candidate.atsScore}%` }}
                      />
                    </div>
                  </div>

                  {/* Top Skills Tags */}
                  <div className="space-y-2">
                    <p className="text-xs font-bold text-slate-700">Top Verified Skills:</p>
                    <div className="flex flex-wrap gap-1.5">
                      {candidate.topSkills.map((s, sIdx) => (
                        <span
                          key={sIdx}
                          className="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-[11px] font-medium text-slate-700"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-100 bg-slate-50/50 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors"
          >
            Close Comparison
          </button>
        </div>
      </div>
    </div>
  );
}
