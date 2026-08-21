import { CheckCircle2, Clock, XCircle, AlertCircle } from 'lucide-react';
import type { CandidateStatus } from '../types';

interface StatusBadgeProps {
  status: CandidateStatus | 'completed' | 'processing' | 'failed';
  className?: string;
}

export default function StatusBadge({ status, className = '' }: StatusBadgeProps) {
  let label = '';
  let colorStyles = '';
  let icon = null;

  switch (status) {
    case 'completed':
      label = 'Completed';
      colorStyles = 'bg-emerald-50 text-emerald-700 border-emerald-200';
      icon = <CheckCircle2 className="w-3 h-3" />;
      break;
    case 'processing':
      label = 'Processing';
      colorStyles = 'bg-blue-50 text-blue-700 border-blue-200';
      icon = <Clock className="w-3 h-3 animate-spin" />;
      break;
    case 'failed':
      label = 'Failed';
      colorStyles = 'bg-red-50 text-red-700 border-red-200';
      icon = <AlertCircle className="w-3 h-3" />;
      break;
    case 'shortlisted':
      label = 'Shortlisted';
      colorStyles = 'bg-emerald-50 text-emerald-700 border-emerald-200';
      icon = <CheckCircle2 className="w-3 h-3" />;
      break;
    case 'pending':
      label = 'Pending';
      colorStyles = 'bg-amber-50 text-amber-700 border-amber-200';
      icon = <Clock className="w-3 h-3" />;
      break;
    case 'rejected':
      label = 'Rejected';
      colorStyles = 'bg-slate-100 text-slate-600 border-slate-200';
      icon = <XCircle className="w-3 h-3" />;
      break;
    default:
      label = String(status);
      colorStyles = 'bg-slate-50 text-slate-600 border-slate-200';
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${colorStyles} ${className}`}
    >
      {icon}
      <span>{label}</span>
    </span>
  );
}
