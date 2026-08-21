import { FileText, X, File } from 'lucide-react';
import { formatFileSize } from '../utils/fileValidation';

interface FilePreviewProps {
  file: File;
  onRemove: () => void;
}

function getFileIconColor(name: string): string {
  if (name.endsWith('.pdf')) return 'text-red-500 bg-red-50';
  if (name.endsWith('.docx')) return 'text-blue-500 bg-blue-50';
  if (name.endsWith('.txt')) return 'text-slate-500 bg-slate-50';
  return 'text-slate-400 bg-slate-50';
}

function getFileTypeLabel(name: string): string {
  if (name.endsWith('.pdf')) return 'PDF';
  if (name.endsWith('.docx')) return 'DOCX';
  if (name.endsWith('.txt')) return 'TXT';
  return 'FILE';
}

export default function FilePreview({ file, onRemove }: FilePreviewProps) {
  const iconClass = getFileIconColor(file.name);
  const typeLabel = getFileTypeLabel(file.name);

  return (
    <div className="flex items-center gap-4 bg-white border border-slate-200 rounded-xl px-5 py-4 animate-scale-in">
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${iconClass}`}>
        {file.name.endsWith('.pdf') ? (
          <FileText className="w-6 h-6" />
        ) : (
          <File className="w-6 h-6" />
        )}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-slate-700 truncate">{file.name}</p>
        <div className="flex items-center gap-2 mt-0.5">
          <span className="text-xs text-slate-400">{formatFileSize(file.size)}</span>
          <span className="text-xs text-slate-300">•</span>
          <span className="text-xs font-medium text-slate-400 uppercase">{typeLabel}</span>
        </div>
      </div>
      <button
        onClick={onRemove}
        className="p-2 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 transition-all"
        aria-label="Remove file"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
