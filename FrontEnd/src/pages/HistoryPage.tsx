import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { History, Plus } from 'lucide-react';
import HistoryTable from '../components/HistoryTable';
import EmptyState from '../components/EmptyState';
import ErrorState from '../components/ErrorState';
import { getAnalysisHistory, getAnalysisById } from '../services/api';
import { useAnalysis } from '../hooks/useAnalysis';
import type { HistoryEntry } from '../types';

export default function HistoryPage() {
  const navigate = useNavigate();
  const { setAnalysisResult } = useAnalysis();
  const [entries, setEntries] = useState<HistoryEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const fetchHistory = async () => {
    try {
      setLoading(true);
      setError(false);
      const data = await getAnalysisHistory();
      setEntries(data);
    } catch (err) {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  const handleSelectEntry = async (id: string) => {
    const analysis = await getAnalysisById(id);
    if (analysis) {
      setAnalysisResult(analysis);
      navigate('/results');
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Analysis History
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Review your previous resume analyses and track improvement over time.
          </p>
        </div>

        <button
          onClick={() => navigate('/')}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>New Analysis</span>
        </button>
      </div>

      {/* Main Content Area */}
      {loading ? (
        <div className="bg-white rounded-2xl border border-slate-100 p-12 text-center shadow-xs">
          <div className="inline-block w-8 h-8 border-3 border-indigo-600 border-t-transparent rounded-full animate-spin mb-3" />
          <p className="text-sm font-medium text-slate-600">Loading history records...</p>
        </div>
      ) : error ? (
        <ErrorState
          title="Could not load history"
          message="Failed to retrieve previous analysis history. Please try again."
          onRetry={fetchHistory}
        />
      ) : entries.length === 0 ? (
        <EmptyState
          icon={History}
          title="No analyses yet"
          description="Upload your resume to get your first AI-powered analysis and start tracking your score history."
          actionLabel="Analyze Resume"
          onAction={() => navigate('/')}
        />
      ) : (
        <HistoryTable entries={entries} onSelectEntry={handleSelectEntry} />
      )}
    </div>
  );
}
