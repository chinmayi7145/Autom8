import { useState } from 'react';
import { AlertTriangle, Lightbulb, Copy, Check, Sparkles } from 'lucide-react';
import type { Improvement } from '../types';

interface ImprovementListProps {
  improvements: Improvement[];
}

export default function ImprovementList({ improvements }: ImprovementListProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm animate-slide-up">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-amber-50 flex items-center justify-center">
            <AlertTriangle className="w-4 h-4 text-amber-500" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-slate-800">Areas to Improve</h3>
            <p className="text-xs text-slate-400">Actionable critique & inline bullet rewrites</p>
          </div>
        </div>
        <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-100">
          {improvements.length} items
        </span>
      </div>

      <div className="space-y-4">
        {improvements.map((item, idx) => {
          const isCopied = copiedId === (item.id || `imp-${idx}`);
          return (
            <div
              key={item.id || idx}
              className="p-4 rounded-xl bg-slate-50/60 border border-slate-100 hover:border-amber-200 hover:bg-amber-50/20 transition-all space-y-3"
            >
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-md bg-amber-100/80 text-amber-700 flex items-center justify-center flex-shrink-0 mt-0.5 font-bold text-xs">
                  {idx + 1}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-sm font-bold text-slate-800">{item.title}</h4>
                    <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-md bg-amber-100 text-amber-800">
                      Recommendation
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">{item.description}</p>
                </div>
              </div>

              {item.suggestion && (
                <div className="ml-9 p-3 rounded-xl bg-white border border-indigo-100 shadow-2xs space-y-2">
                  <div className="flex items-center justify-between text-xs text-indigo-600 font-semibold">
                    <span className="flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
                      <span>Suggested AI Rewrite:</span>
                    </span>
                    <button
                      onClick={() => handleCopy(item.id || `imp-${idx}`, item.suggestion)}
                      className="inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-md bg-indigo-50 hover:bg-indigo-100 text-indigo-700 transition-colors cursor-pointer"
                      title="Copy rewrite to clipboard"
                    >
                      {isCopied ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-600" />
                          <span className="text-emerald-700 font-semibold">Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3 text-indigo-500" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed font-mono bg-slate-50 p-2 rounded-lg border border-slate-100">
                    "{item.suggestion}"
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
