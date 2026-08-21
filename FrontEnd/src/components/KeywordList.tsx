import { Tag, HelpCircle } from 'lucide-react';
import type { MissingKeyword } from '../types';

interface KeywordListProps {
  keywords: MissingKeyword[];
}

export default function KeywordList({ keywords }: KeywordListProps) {
  if (!keywords || keywords.length === 0) {
    return null;
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm animate-slide-up">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-amber-50 flex items-center justify-center">
            <Tag className="w-4 h-4 text-amber-600" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-slate-800">Missing Keywords</h3>
            <p className="text-xs text-slate-500 mt-0.5">
              These keywords appear relevant to the target job but are not clearly present in your resume.
            </p>
          </div>
        </div>
        <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-200 flex-shrink-0">
          {keywords.length} keyword{keywords.length > 1 ? 's' : ''} found
        </span>
      </div>

      <div className="flex flex-wrap gap-2 pt-2">
        {keywords.map((kw) => (
          <span
            key={kw.id}
            className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg bg-amber-50/80 text-amber-800 border border-amber-200/80 hover:bg-amber-100/80 transition-colors"
          >
            <Tag className="w-3 h-3 text-amber-600" />
            {kw.keyword}
          </span>
        ))}
      </div>

      <div className="mt-4 flex items-center gap-2 text-xs text-slate-400">
        <HelpCircle className="w-3.5 h-3.5 flex-shrink-0" />
        <span>Incorporate these naturally into relevant experience bullet points or your skills section.</span>
      </div>
    </div>
  );
}
