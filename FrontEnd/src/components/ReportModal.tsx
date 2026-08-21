import { X, Printer, Download, CheckCircle2, FileText, Sparkles } from 'lucide-react';
import type { ResumeAnalysis } from '../types';
import { getScoreColor } from '../utils/scoreHelpers';

interface ReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  analysis: ResumeAnalysis;
}

export default function ReportModal({ isOpen, onClose, analysis }: ReportModalProps) {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity" onClick={onClose} />

      {/* Modal Card */}
      <div className="relative bg-white rounded-3xl max-w-3xl w-full p-6 sm:p-8 shadow-2xl border border-slate-100 max-h-[90vh] overflow-y-auto z-10 animate-scale-in">
        {/* Header Actions */}
        <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Executive Resume Assessment Report</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
              aria-label="Close report"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Report Content */}
        <div className="space-y-6 pt-6 print:p-0">
          {/* Top Banner */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900 text-white p-6 rounded-2xl">
            <div>
              <p className="text-xs text-indigo-300 font-semibold tracking-wider uppercase">
                ResumeIQ Analysis Report
              </p>
              <h3 className="text-2xl font-bold mt-0.5">{analysis.profile.name}</h3>
              <p className="text-xs text-slate-400 mt-1">
                {analysis.profile.title} • {analysis.fileName} • {analysis.analysisDate}
              </p>
            </div>

            <div className="flex items-center gap-3 bg-slate-800/80 px-5 py-3 rounded-xl border border-slate-700/60 self-start sm:self-auto">
              <div className="text-right">
                <p className="text-[10px] text-slate-400 uppercase font-semibold">Overall Score</p>
                <p className="text-xs font-bold text-emerald-400">{analysis.overallLabel}</p>
              </div>
              <div
                className="text-3xl font-extrabold"
                style={{ color: getScoreColor(analysis.overallScore) }}
              >
                {analysis.overallScore}
              </div>
            </div>
          </div>

          {/* Metric Breakdown Table */}
          <div>
            <h4 className="text-sm font-bold text-slate-800 mb-3">Assessment Metrics</h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {analysis.scoreBreakdown.map((m) => (
                <div key={m.label} className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                  <p className="text-xs text-slate-500 font-medium">{m.label}</p>
                  <p
                    className="text-xl font-bold mt-1"
                    style={{ color: getScoreColor(m.score) }}
                  >
                    {m.score}/100
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* AI Executive Summary */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
            <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-1.5">
              Executive Summary
            </h4>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {analysis.resumeSummary}
            </p>
          </div>

          {/* Strengths & Improvements */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl border border-emerald-100 bg-emerald-50/20">
              <h4 className="text-xs font-bold text-emerald-800 uppercase tracking-wider mb-2">
                Top Strengths
              </h4>
              <ul className="text-xs text-slate-600 space-y-2">
                {analysis.strengths.slice(0, 3).map((s) => (
                  <li key={s.id} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>{s.title}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-xl border border-amber-100 bg-amber-50/20">
              <h4 className="text-xs font-bold text-amber-800 uppercase tracking-wider mb-2">
                Priority Action Items
              </h4>
              <ul className="text-xs text-slate-600 space-y-2">
                {analysis.recommendations.slice(0, 3).map((r) => (
                  <li key={r.id} className="flex items-start gap-2">
                    <span className="w-3.5 h-3.5 rounded-full bg-amber-500 text-white text-[9px] font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                      {r.order}
                    </span>
                    <span>{r.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Footer note */}
          <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
            <span>Generated by ResumeIQ • AI Resume Intelligence</span>
            <span>https://resumeiq.ai</span>
          </div>
        </div>
      </div>
    </div>
  );
}
