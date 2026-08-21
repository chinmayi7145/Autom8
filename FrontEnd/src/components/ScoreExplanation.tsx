import { useState } from 'react';
import { HelpCircle, ChevronDown, Sparkles, Code2, Briefcase, FileCheck, LayoutTemplate, KeyRound } from 'lucide-react';
import type { ScoreExplanationItem } from '../types';

interface ScoreExplanationProps {
  explanations: ScoreExplanationItem[];
}

function getCategoryIcon(category: string) {
  const lower = category.toLowerCase();
  if (lower.includes('skill')) return <Code2 className="w-4 h-4 text-indigo-500" />;
  if (lower.includes('exp')) return <Briefcase className="w-4 h-4 text-blue-500" />;
  if (lower.includes('ats')) return <FileCheck className="w-4 h-4 text-emerald-500" />;
  if (lower.includes('format')) return <LayoutTemplate className="w-4 h-4 text-purple-500" />;
  if (lower.includes('keyword')) return <KeyRound className="w-4 h-4 text-amber-500" />;
  return <Sparkles className="w-4 h-4 text-slate-500" />;
}

export default function ScoreExplanation({ explanations }: ScoreExplanationProps) {
  const [openItems, setOpenItems] = useState<Record<string, boolean>>({
    [explanations[0]?.id || '0']: true, // first one open by default
  });

  const toggleItem = (id: string) => {
    setOpenItems((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm animate-slide-up">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center flex-shrink-0">
          <HelpCircle className="w-5 h-5 text-purple-600" />
        </div>
        <div>
          <h3 className="text-base font-semibold text-slate-800">Why did I get this score?</h3>
          <p className="text-xs text-slate-500 mt-0.5">Transparent breakdown of our scoring criteria and methodology</p>
        </div>
      </div>

      <div className="space-y-2.5">
        {explanations.map((item) => {
          const isOpen = !!openItems[item.id];
          return (
            <div
              key={item.id}
              className={`rounded-xl border transition-all duration-200 overflow-hidden ${
                isOpen ? 'border-indigo-100 bg-indigo-50/10' : 'border-slate-100 bg-slate-50/50 hover:bg-slate-50'
              }`}
            >
              <button
                onClick={() => toggleItem(item.id)}
                className="w-full flex items-center justify-between p-4 text-left font-medium text-slate-700 hover:text-slate-900 transition-colors"
                aria-expanded={isOpen}
              >
                <div className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-lg bg-white shadow-xs flex items-center justify-center border border-slate-100">
                    {getCategoryIcon(item.category)}
                  </div>
                  <span className="text-sm font-semibold">{item.category}</span>
                </div>
                <ChevronDown
                  className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                    isOpen ? 'transform rotate-180 text-indigo-600' : ''
                  }`}
                />
              </button>

              {isOpen && (
                <div className="px-4 pb-4 pt-1 text-xs text-slate-600 leading-relaxed border-t border-slate-100/60 mt-1">
                  {item.explanation}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
