import { Check, Loader2, Circle } from 'lucide-react';
import type { AnalysisStep } from '../types';

interface AnalysisProgressProps {
  steps: AnalysisStep[];
}

export default function AnalysisProgress({ steps }: AnalysisProgressProps) {
  return (
    <div className="space-y-3">
      {steps.map((step, index) => (
        <div
          key={step.id}
          className={`flex items-center gap-4 px-5 py-3.5 rounded-xl transition-all duration-500 ${
            step.status === 'completed'
              ? 'bg-emerald-50/80 border border-emerald-100'
              : step.status === 'active'
              ? 'bg-indigo-50/80 border border-indigo-100'
              : 'bg-white border border-slate-100'
          }`}
          style={{
            animationDelay: `${index * 100}ms`,
          }}
        >
          <div className="flex-shrink-0">
            {step.status === 'completed' ? (
              <div className="w-7 h-7 rounded-full bg-emerald-500 flex items-center justify-center animate-scale-in">
                <Check className="w-4 h-4 text-white" />
              </div>
            ) : step.status === 'active' ? (
              <div className="w-7 h-7 rounded-full bg-indigo-100 flex items-center justify-center">
                <Loader2 className="w-4 h-4 text-indigo-600 animate-spin" />
              </div>
            ) : (
              <div className="w-7 h-7 rounded-full bg-slate-100 flex items-center justify-center">
                <Circle className="w-3 h-3 text-slate-300" />
              </div>
            )}
          </div>
          <span
            className={`text-sm font-medium transition-colors ${
              step.status === 'completed'
                ? 'text-emerald-700'
                : step.status === 'active'
                ? 'text-indigo-700'
                : 'text-slate-400'
            }`}
          >
            {step.label}
          </span>
          {step.status === 'completed' && (
            <span className="ml-auto text-xs text-emerald-500 font-medium">Done</span>
          )}
        </div>
      ))}
    </div>
  );
}
