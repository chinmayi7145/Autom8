import { FileText, Info } from 'lucide-react';

interface JobDescriptionInputProps {
  value: string;
  onChange: (value: string) => void;
}

export default function JobDescriptionInput({ value, onChange }: JobDescriptionInputProps) {
  const maxChars = 5000;

  return (
    <div className="space-y-3 animate-fade-in">
      <div className="flex items-center gap-2">
        <FileText className="w-4 h-4 text-slate-500" />
        <h3 className="text-sm font-semibold text-slate-700">Target Job Description</h3>
        <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-slate-100 text-slate-500 uppercase tracking-wider">
          Optional
        </span>
      </div>

      <div className="relative">
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value.slice(0, maxChars))}
          placeholder="Paste the job description here to compare your resume against the role..."
          className="w-full h-32 px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm text-slate-700 placeholder:text-slate-400 resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-300 transition-all"
          aria-label="Job description"
        />
        <div className="flex items-center justify-between mt-1.5 px-1">
          <div className="flex items-center gap-1.5 text-xs text-slate-400">
            <Info className="w-3 h-3" />
            <span>Adding a job description helps identify missing keywords and calculate your resume-to-job match.</span>
          </div>
          <span className="text-xs text-slate-400 flex-shrink-0 ml-2">
            {value.length.toLocaleString()} / {maxChars.toLocaleString()}
          </span>
        </div>
      </div>
    </div>
  );
}
