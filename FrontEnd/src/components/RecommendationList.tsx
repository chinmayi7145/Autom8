import { ListOrdered, ArrowRight } from 'lucide-react';
import type { Recommendation } from '../types';

interface RecommendationListProps {
  recommendations: Recommendation[];
}

export default function RecommendationList({ recommendations }: RecommendationListProps) {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm animate-slide-up">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center flex-shrink-0">
          <ListOrdered className="w-5 h-5 text-indigo-600" />
        </div>
        <div>
          <h3 className="text-base font-semibold text-slate-800">Recommended Improvements</h3>
          <p className="text-xs text-slate-500 mt-0.5">Prioritized action items to increase your score</p>
        </div>
      </div>

      <div className="space-y-3">
        {recommendations.map((rec, index) => (
          <div
            key={rec.id || index}
            className="flex items-start gap-3.5 p-4 rounded-xl bg-slate-50/80 border border-slate-100 hover:border-indigo-100 hover:bg-indigo-50/20 transition-all group"
          >
            <div className="w-7 h-7 rounded-lg bg-indigo-600 text-white text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5 shadow-sm group-hover:bg-indigo-700 transition-colors">
              {rec.order || index + 1}
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-slate-700 leading-relaxed group-hover:text-slate-900 transition-colors">
                {rec.text}
              </p>
            </div>
            <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-indigo-500 opacity-0 group-hover:opacity-100 transition-all flex-shrink-0 mt-1 transform group-hover:translate-x-0.5" />
          </div>
        ))}
      </div>
    </div>
  );
}
