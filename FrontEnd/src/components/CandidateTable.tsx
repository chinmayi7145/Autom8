import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Eye, Filter, ArrowUpDown, Download, CheckCircle2 } from 'lucide-react';
import type { Candidate } from '../types';
import StatusBadge from './StatusBadge';
import SkillTags from './SkillTags';
import CandidateCard from './CandidateCard';
import { getScoreColor } from '../utils/scoreHelpers';
import { exportCandidatesCSV } from '../services/api';

interface CandidateTableProps {
  candidates: Candidate[];
}

export default function CandidateTable({ candidates }: CandidateTableProps) {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [scoreFilter, setScoreFilter] = useState<'all' | 'high' | 'medium' | 'low'>('all');
  const [sortBy, setSortBy] = useState<'score' | 'skills' | 'exp' | 'ats'>('score');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [exported, setExported] = useState(false);

  const filteredCandidates = useMemo(() => {
    return candidates
      .filter((c) => {
        const matchesSearch =
          c.name.toLowerCase().includes(search.toLowerCase()) ||
          c.email.toLowerCase().includes(search.toLowerCase()) ||
          c.topSkills.some((s) => s.toLowerCase().includes(search.toLowerCase()));

        let matchesStatus = true;
        if (statusFilter !== 'all') matchesStatus = c.status === statusFilter;

        let matchesScore = true;
        if (scoreFilter === 'high') matchesScore = c.overallScore >= 80;
        else if (scoreFilter === 'medium') matchesScore = c.overallScore >= 70 && c.overallScore < 80;
        else if (scoreFilter === 'low') matchesScore = c.overallScore < 70;

        return matchesSearch && matchesStatus && matchesScore;
      })
      .sort((a, b) => {
        let valA = a.overallScore;
        let valB = b.overallScore;

        if (sortBy === 'skills') {
          valA = a.skillsMatch;
          valB = b.skillsMatch;
        } else if (sortBy === 'exp') {
          valA = a.experienceMatch;
          valB = b.experienceMatch;
        } else if (sortBy === 'ats') {
          valA = a.atsScore;
          valB = b.atsScore;
        }

        return sortOrder === 'desc' ? valB - valA : valA - valB;
      });
  }, [candidates, search, statusFilter, scoreFilter, sortBy, sortOrder]);

  const handleExport = async () => {
    await exportCandidatesCSV(filteredCandidates);
    setExported(true);
    setTimeout(() => setExported(false), 3000);
  };

  return (
    <div className="space-y-4">
      {/* Controls & Export bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search candidates by name, email, skill..."
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200/80 rounded-xl text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-300 transition-all"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Status Filter */}
          <div className="flex items-center gap-1.5 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200/80 text-xs font-medium text-slate-600">
            <Filter className="w-3.5 h-3.5 text-slate-400" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-transparent border-none focus:outline-none text-slate-700 text-xs font-medium cursor-pointer"
            >
              <option value="all">All Statuses</option>
              <option value="shortlisted">Shortlisted</option>
              <option value="pending">Pending</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>

          {/* Score filter */}
          <div className="flex items-center gap-1.5 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200/80 text-xs font-medium text-slate-600">
            <select
              value={scoreFilter}
              onChange={(e) => setScoreFilter(e.target.value as any)}
              className="bg-transparent border-none focus:outline-none text-slate-700 text-xs font-medium cursor-pointer"
            >
              <option value="all">All Scores</option>
              <option value="high">Score 80+ (Strong)</option>
              <option value="medium">Score 70–79</option>
              <option value="low">Score &lt;70</option>
            </select>
          </div>

          {/* Sorter */}
          <div className="flex items-center gap-1.5 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200/80 text-xs font-medium text-slate-600">
            <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-transparent border-none focus:outline-none text-slate-700 text-xs font-medium cursor-pointer"
            >
              <option value="score">Sort: Overall Score</option>
              <option value="skills">Sort: Skills Match</option>
              <option value="exp">Sort: Experience</option>
              <option value="ats">Sort: ATS Score</option>
            </select>
          </div>

          {/* Export CSV Button */}
          <button
            onClick={handleExport}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all ${
              exported
                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                : 'bg-slate-900 text-white hover:bg-slate-800 border-slate-900 shadow-xs'
            }`}
          >
            {exported ? (
              <>
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Exported!</span>
              </>
            ) : (
              <>
                <Download className="w-3.5 h-3.5" />
                <span>Export CSV</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Desktop Candidate Table */}
      <div className="hidden lg:block bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50/50 text-xs font-semibold text-slate-400 uppercase tracking-wider">
              <th className="py-3.5 px-4 w-12 text-center">Rank</th>
              <th className="py-3.5 px-4">Candidate</th>
              <th className="py-3.5 px-4 text-center">Overall</th>
              <th className="py-3.5 px-4 text-center">Skills</th>
              <th className="py-3.5 px-4 text-center">Experience</th>
              <th className="py-3.5 px-4 text-center">ATS</th>
              <th className="py-3.5 px-4">Top Skills</th>
              <th className="py-3.5 px-4">Status</th>
              <th className="py-3.5 px-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {filteredCandidates.length === 0 ? (
              <tr>
                <td colSpan={9} className="py-12 text-center text-slate-400 text-sm">
                  No candidates match the selected filters.
                </td>
              </tr>
            ) : (
              filteredCandidates.map((candidate, index) => (
                <tr key={candidate.id} className="hover:bg-slate-50/60 transition-colors">
                  <td className="py-4 px-4 text-center font-bold text-slate-400 text-xs">
                    #{index + 1}
                  </td>
                  <td className="py-4 px-4">
                    <div>
                      <p className="font-semibold text-slate-800">{candidate.name}</p>
                      <p className="text-xs text-slate-400">{candidate.email}</p>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-center">
                    <span
                      className="inline-flex items-center justify-center px-2.5 py-1 rounded-lg text-xs font-bold"
                      style={{
                        backgroundColor: `${getScoreColor(candidate.overallScore)}15`,
                        color: getScoreColor(candidate.overallScore),
                      }}
                    >
                      {candidate.overallScore}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-center">
                    <span
                      className="text-xs font-bold"
                      style={{ color: getScoreColor(candidate.skillsMatch) }}
                    >
                      {candidate.skillsMatch}%
                    </span>
                  </td>
                  <td className="py-4 px-4 text-center">
                    <span
                      className="text-xs font-bold"
                      style={{ color: getScoreColor(candidate.experienceMatch) }}
                    >
                      {candidate.experienceMatch}%
                    </span>
                  </td>
                  <td className="py-4 px-4 text-center">
                    <span
                      className="text-xs font-bold"
                      style={{ color: getScoreColor(candidate.atsScore) }}
                    >
                      {candidate.atsScore}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <div className="max-w-[200px]">
                      <SkillTags skills={candidate.topSkills.slice(0, 3)} variant="compact" />
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <StatusBadge status={candidate.status} />
                  </td>
                  <td className="py-4 px-4 text-right">
                    <button
                      onClick={() => navigate(`/recruiter/candidate/${candidate.id}`)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-50 text-indigo-600 hover:bg-indigo-600 hover:text-white transition-all shadow-xs"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Review</span>
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Mobile / Tablet Candidate Cards */}
      <div className="lg:hidden space-y-3">
        {filteredCandidates.length === 0 ? (
          <div className="bg-white p-8 rounded-2xl border border-slate-100 text-center text-slate-400 text-sm">
            No candidates match the selected filters.
          </div>
        ) : (
          filteredCandidates.map((candidate, index) => (
            <CandidateCard key={candidate.id} candidate={candidate} rank={index + 1} />
          ))
        )}
      </div>
    </div>
  );
}
