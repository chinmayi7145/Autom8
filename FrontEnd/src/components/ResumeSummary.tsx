import { Sparkles } from 'lucide-react';

interface ResumeSummaryProps {
  summary: string;
}

export default function ResumeSummary({ summary }: ResumeSummaryProps) {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm animate-slide-up">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-8 h-8 rounded-lg bg-purple-50 flex items-center justify-center">
          <Sparkles className="w-4 h-4 text-purple-500" />
        </div>
        <h3 className="text-base font-semibold text-slate-800">Resume Summary</h3>
        <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-purple-50 text-purple-600 uppercase tracking-wider">
          AI Generated
        </span>
      </div>
      <p className="text-sm text-slate-600 leading-relaxed">{summary}</p>
    </div>
  );
}
