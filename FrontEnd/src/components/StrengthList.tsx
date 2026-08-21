import { CheckCircle2 } from 'lucide-react';
import type { Strength } from '../types';

interface StrengthListProps {
  strengths: Strength[];
}

export default function StrengthList({ strengths }: StrengthListProps) {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm animate-slide-up">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center">
          <CheckCircle2 className="w-4 h-4 text-emerald-500" />
        </div>
        <h3 className="text-base font-semibold text-slate-800">What's Working Well</h3>
      </div>

      <div className="space-y-3">
        {strengths.map((strength) => (
          <div
            key={strength.id}
            className="flex gap-3 p-3.5 rounded-xl bg-emerald-50/50 border border-emerald-100/50 hover:bg-emerald-50 transition-colors"
          >
            <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="text-sm font-semibold text-slate-800">{strength.title}</h4>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">{strength.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
