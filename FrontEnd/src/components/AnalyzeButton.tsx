import { Sparkles } from 'lucide-react';

interface AnalyzeButtonProps {
  disabled: boolean;
  onClick: () => void;
}

export default function AnalyzeButton({ disabled, onClick }: AnalyzeButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`w-full sm:w-auto flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-xl text-sm font-semibold transition-all duration-300 ${
        disabled
          ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
          : 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/25 hover:shadow-xl hover:shadow-indigo-500/30 hover:scale-[1.02] active:scale-[0.98]'
      }`}
      aria-label="Analyze my resume"
    >
      <Sparkles className={`w-4 h-4 ${disabled ? '' : 'animate-pulse-soft'}`} />
      <span>Analyze My Resume</span>
    </button>
  );
}
