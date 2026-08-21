import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Eye, FileText, Calendar, Filter, ArrowUpDown } from 'lucide-react';
import type { HistoryEntry } from '../types';
import StatusBadge from './StatusBadge';
import { getScoreColor } from '../utils/scoreHelpers';

interface HistoryTableProps {
  entries: HistoryEntry[];
  onSelectEntry?: (id: string) => void;
}

export default function HistoryTable({ entries, onSelectEntry }: HistoryTableProps) {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [scoreFilter, setScoreFilter] = useState<'all' | 'high' | 'medium' | 'low'>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'date' | 'score'>('date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  const filteredEntries = useMemo(() => {
    return entries
      .filter((entry) => {
        // Search term
        const matchesSearch =
          entry.fileName.toLowerCase().includes(search.toLowerCase()) ||
          (entry.jobDescription && entry.jobDescription.toLowerCase().includes(search.toLowerCase()));

        // Score filter
        let matchesScore = true;
        if (scoreFilter === 'high') matchesScore = entry.overallScore >= 80;
        else if (scoreFilter === 'medium') matchesScore = entry.overallScore >= 60 && entry.overallScore < 80;
        else if (scoreFilter === 'low') matchesScore = entry.overallScore < 60 && entry.overallScore > 0;

        // Status filter
        let matchesStatus = true;
        if (statusFilter !== 'all') matchesStatus = entry.status === statusFilter;

        return matchesSearch && matchesScore && matchesStatus;
      })
      .sort((a, b) => {
        if (sortBy === 'score') {
          return sortOrder === 'desc' ? b.overallScore - a.overallScore : a.overallScore - b.overallScore;
        }
        return sortOrder === 'desc'
          ? new Date(b.date).getTime() - new Date(a.date).getTime()
          : new Date(a.date).getTime() - new Date(b.date).getTime();
      });
  }, [entries, search, scoreFilter, statusFilter, sortBy, sortOrder]);

  const handleView = (id: string) => {
    if (onSelectEntry) {
      onSelectEntry(id);
    } else {
      navigate('/results');
    }
  };

  return (
    <div className="space-y-4">
      {/* Controls Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-3">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by resume name or JD..."
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200/80 rounded-xl text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-300 transition-all"
          />
        </div>

        {/* Filters & Sorters */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Score filter */}
          <div className="flex items-center gap-1.5 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200/80 text-xs font-medium text-slate-600">
            <Filter className="w-3.5 h-3.5 text-slate-400" />
            <select
              value={scoreFilter}
              onChange={(e) => setScoreFilter(e.target.value as any)}
              className="bg-transparent border-none focus:outline-none text-slate-700 text-xs font-medium cursor-pointer"
            >
              <option value="all">All Scores</option>
              <option value="high">Score 80+ (Strong)</option>
              <option value="medium">Score 60–79 (Average)</option>
              <option value="low">Score &lt;60 (Needs Work)</option>
            </select>
          </div>

          {/* Status filter */}
          <div className="flex items-center gap-1.5 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200/80 text-xs font-medium text-slate-600">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-transparent border-none focus:outline-none text-slate-700 text-xs font-medium cursor-pointer"
            >
              <option value="all">All Statuses</option>
              <option value="completed">Completed</option>
              <option value="processing">Processing</option>
              <option value="failed">Failed</option>
            </select>
          </div>

          {/* Sort toggle */}
          <button
            onClick={() => {
              if (sortBy === 'date') {
                setSortBy('score');
                setSortOrder('desc');
              } else {
                setSortBy('date');
                setSortOrder(sortOrder === 'desc' ? 'asc' : 'desc');
              }
            }}
            className="flex items-center gap-1.5 bg-slate-50 hover:bg-slate-100 px-3 py-2 rounded-xl border border-slate-200/80 text-xs font-medium text-slate-600 transition-colors"
          >
            <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
            <span>Sort: {sortBy === 'date' ? 'Date' : 'Score'}</span>
          </button>
        </div>
      </div>

      {/* Desktop Table View */}
      <div className="hidden md:block bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50/50 text-xs font-semibold text-slate-400 uppercase tracking-wider">
              <th className="py-3.5 px-5">Resume Name</th>
              <th className="py-3.5 px-5">Analysis Date</th>
              <th className="py-3.5 px-5">Target JD</th>
              <th className="py-3.5 px-5 text-center">Overall Score</th>
              <th className="py-3.5 px-5">Status</th>
              <th className="py-3.5 px-5 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {filteredEntries.length === 0 ? (
              <tr>
                <td colSpan={6} className="py-12 text-center text-slate-400 text-sm">
                  No matching analyses found.
                </td>
              </tr>
            ) : (
              filteredEntries.map((entry) => (
                <tr key={entry.id} className="hover:bg-slate-50/60 transition-colors">
                  <td className="py-4 px-5">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center flex-shrink-0">
                        <FileText className="w-4 h-4 text-indigo-600" />
                      </div>
                      <span className="font-semibold text-slate-800">{entry.fileName}</span>
                    </div>
                  </td>
                  <td className="py-4 px-5 text-slate-500 text-xs">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      <span>{entry.date}</span>
                    </div>
                  </td>
                  <td className="py-4 px-5 text-xs text-slate-600">
                    {entry.jobDescription ? (
                      <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 font-medium">
                        {entry.jobDescription}
                      </span>
                    ) : (
                      <span className="text-slate-400 italic">None</span>
                    )}
                  </td>
                  <td className="py-4 px-5 text-center">
                    {entry.overallScore > 0 ? (
                      <span
                        className="inline-flex items-center justify-center px-2.5 py-1 rounded-lg text-xs font-bold"
                        style={{
                          backgroundColor: `${getScoreColor(entry.overallScore)}15`,
                          color: getScoreColor(entry.overallScore),
                        }}
                      >
                        {entry.overallScore} / 100
                      </span>
                    ) : (
                      <span className="text-xs text-slate-400">—</span>
                    )}
                  </td>
                  <td className="py-4 px-5">
                    <StatusBadge status={entry.status} />
                  </td>
                  <td className="py-4 px-5 text-right">
                    <button
                      onClick={() => handleView(entry.id)}
                      disabled={entry.status !== 'completed'}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                        entry.status === 'completed'
                          ? 'bg-indigo-50 text-indigo-600 hover:bg-indigo-600 hover:text-white'
                          : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                      }`}
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>View</span>
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Mobile Card List View */}
      <div className="md:hidden space-y-3">
        {filteredEntries.length === 0 ? (
          <div className="bg-white p-8 rounded-2xl border border-slate-100 text-center text-slate-400 text-sm">
            No matching analyses found.
          </div>
        ) : (
          filteredEntries.map((entry) => (
            <div
              key={entry.id}
              className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs space-y-3"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-indigo-50 flex items-center justify-center flex-shrink-0">
                    <FileText className="w-4 h-4 text-indigo-600" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-800">{entry.fileName}</h4>
                    <p className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                      <Calendar className="w-3 h-3" />
                      <span>{entry.date}</span>
                    </p>
                  </div>
                </div>
                <StatusBadge status={entry.status} />
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
                <div>
                  <span className="text-slate-400">Score: </span>
                  {entry.overallScore > 0 ? (
                    <span
                      className="font-bold ml-1"
                      style={{ color: getScoreColor(entry.overallScore) }}
                    >
                      {entry.overallScore}/100
                    </span>
                  ) : (
                    <span className="text-slate-400">—</span>
                  )}
                </div>

                {entry.jobDescription && (
                  <span className="truncate max-w-[120px] text-slate-500 bg-slate-100 px-2 py-0.5 rounded text-[11px]">
                    {entry.jobDescription}
                  </span>
                )}

                <button
                  onClick={() => handleView(entry.id)}
                  disabled={entry.status !== 'completed'}
                  className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg font-semibold text-xs ${
                    entry.status === 'completed'
                      ? 'bg-indigo-50 text-indigo-600'
                      : 'bg-slate-100 text-slate-400'
                  }`}
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>View</span>
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
