import { CheckCircle2, AlertTriangle, XCircle, Info, ShieldCheck } from 'lucide-react';
import type { ATSCheckItem } from '../types';
import { getScoreColor } from '../utils/scoreHelpers';

interface ATSCompatibilityProps {
  score: number;
  checks: ATSCheckItem[];
  description: string;
}

export default function ATSCompatibility({ score, checks, description }: ATSCompatibilityProps) {
  const scoreColor = getScoreColor(score);

  return (
    <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm animate-slide-up">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0">
            <ShieldCheck className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-slate-800">ATS Compatibility</h3>
            <p className="text-xs text-slate-500 mt-0.5">Machine readability & parsing readiness</p>
          </div>
        </div>

        {/* Score indicator */}
        <div className="flex items-center gap-3 bg-slate-50 px-4 py-2 rounded-xl border border-slate-100 self-start sm:self-auto">
          <span className="text-xs text-slate-500 font-medium">ATS Score</span>
          <div className="flex items-baseline gap-1">
            <span className="text-xl font-bold" style={{ color: scoreColor }}>
              {score}
            </span>
            <span className="text-xs text-slate-400 font-medium">/100</span>
          </div>
        </div>
      </div>

      {/* Checklist */}
      <div className="space-y-2.5 mb-5">
        {checks.map((check) => {
          let statusIcon = <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />;
          let statusBg = 'bg-emerald-50/50 border-emerald-100/60 text-slate-700';

          if (check.status === 'warning') {
            statusIcon = <AlertTriangle className="w-4 h-4 text-amber-500 flex-shrink-0" />;
            statusBg = 'bg-amber-50/50 border-amber-100/60 text-slate-700';
          } else if (check.status === 'fail') {
            statusIcon = <XCircle className="w-4 h-4 text-red-500 flex-shrink-0" />;
            statusBg = 'bg-red-50/50 border-red-100/60 text-slate-700';
          }

          return (
            <div
              key={check.id}
              className={`flex items-center gap-3 p-3 rounded-xl border text-sm font-medium ${statusBg}`}
            >
              {statusIcon}
              <span>{check.label}</span>
            </div>
          );
        })}
      </div>

      {/* Info footer */}
      <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-slate-50 border border-slate-100 text-xs text-slate-500 leading-relaxed">
        <Info className="w-4 h-4 text-slate-400 flex-shrink-0 mt-0.5" />
        <span>{description}</span>
      </div>
    </div>
  );
}
