import { useNavigate } from 'react-router-dom';
import { Eye, Mail, Phone, ArrowUpRight } from 'lucide-react';
import type { Candidate } from '../types';
import StatusBadge from './StatusBadge';
import SkillTags from './SkillTags';
import { getScoreColor } from '../utils/scoreHelpers';

interface CandidateCardProps {
  candidate: Candidate;
  rank: number;
}

export default function CandidateCard({ candidate, rank }: CandidateCardProps) {
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-xs space-y-4">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-slate-900 text-white text-xs font-bold flex items-center justify-center flex-shrink-0">
            #{rank}
          </div>
          <div>
            <h4 className="text-base font-bold text-slate-800">{candidate.name}</h4>
            <div className="flex items-center gap-3 text-xs text-slate-400 mt-0.5">
              <span className="flex items-center gap-1">
                <Mail className="w-3 h-3" />
                {candidate.email}
              </span>
            </div>
          </div>
        </div>
        <StatusBadge status={candidate.status} />
      </div>

      {/* Scores Grid */}
      <div className="grid grid-cols-4 gap-2 bg-slate-50 p-3 rounded-xl text-center">
        <div>
          <p className="text-[10px] text-slate-400 uppercase font-semibold">Overall</p>
          <p
            className="text-base font-bold mt-0.5"
            style={{ color: getScoreColor(candidate.overallScore) }}
          >
            {candidate.overallScore}
          </p>
        </div>
        <div>
          <p className="text-[10px] text-slate-400 uppercase font-semibold">Skills</p>
          <p
            className="text-base font-bold mt-0.5"
            style={{ color: getScoreColor(candidate.skillsMatch) }}
          >
            {candidate.skillsMatch}
          </p>
        </div>
        <div>
          <p className="text-[10px] text-slate-400 uppercase font-semibold">Exp Match</p>
          <p
            className="text-base font-bold mt-0.5"
            style={{ color: getScoreColor(candidate.experienceMatch) }}
          >
            {candidate.experienceMatch}
          </p>
        </div>
        <div>
          <p className="text-[10px] text-slate-400 uppercase font-semibold">ATS</p>
          <p
            className="text-base font-bold mt-0.5"
            style={{ color: getScoreColor(candidate.atsScore) }}
          >
            {candidate.atsScore}
          </p>
        </div>
      </div>

      {/* Skills */}
      <div>
        <SkillTags skills={candidate.topSkills} variant="compact" />
      </div>

      {/* Action */}
      <button
        onClick={() => navigate(`/recruiter/candidate/${candidate.id}`)}
        className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-slate-50 hover:bg-indigo-50 hover:text-indigo-600 text-slate-700 text-xs font-semibold border border-slate-200/80 transition-colors"
      >
        <span>View Full Analysis</span>
        <ArrowUpRight className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
