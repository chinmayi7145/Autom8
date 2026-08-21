import { useCallback, useState, useRef } from 'react';
import { Upload, FileText, AlertCircle } from 'lucide-react';

interface UploadDropzoneProps {
  onFileSelect: (file: File) => void;
  error: string | null;
  hasFile: boolean;
}

export default function UploadDropzone({ onFileSelect, error, hasFile }: UploadDropzoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      const file = e.dataTransfer.files[0];
      if (file) onFileSelect(file);
    },
    [onFileSelect]
  );

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) onFileSelect(file);
      // Reset so same file can be re-selected
      e.target.value = '';
    },
    [onFileSelect]
  );

  if (hasFile) return null;

  return (
    <div className="space-y-2">
      <div
        role="button"
        tabIndex={0}
        aria-label="Upload resume file"
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        className={`relative border-2 border-dashed rounded-2xl p-12 text-center cursor-pointer transition-all duration-300 group ${
          isDragging
            ? 'border-indigo-400 bg-indigo-50/80 scale-[1.01]'
            : error
            ? 'border-red-300 bg-red-50/30 hover:border-red-400'
            : 'border-slate-200 bg-white hover:border-indigo-300 hover:bg-indigo-50/30'
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept=".pdf,.docx,.txt,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,text/plain"
          onChange={handleChange}
          className="hidden"
          aria-hidden="true"
        />

        <div className="flex flex-col items-center gap-4">
          <div
            className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-300 ${
              isDragging
                ? 'bg-indigo-100 scale-110'
                : error
                ? 'bg-red-100'
                : 'bg-slate-100 group-hover:bg-indigo-100 group-hover:scale-105'
            }`}
          >
            {error ? (
              <AlertCircle className="w-8 h-8 text-red-500" />
            ) : isDragging ? (
              <FileText className="w-8 h-8 text-indigo-500" />
            ) : (
              <Upload className="w-8 h-8 text-slate-400 group-hover:text-indigo-500 transition-colors" />
            )}
          </div>

          <div>
            <p className={`text-base font-semibold ${error ? 'text-red-700' : 'text-slate-700'}`}>
              {error ? 'Upload Error' : isDragging ? 'Drop your resume here' : 'Drag & drop your resume here'}
            </p>
            {error ? (
              <p className="text-sm text-red-500 mt-1">{error}</p>
            ) : (
              <p className="text-sm text-slate-400 mt-1">
                or{' '}
                <span className="text-indigo-500 font-medium underline underline-offset-2">
                  choose a file
                </span>
              </p>
            )}
          </div>

          <div className="flex items-center gap-4 text-xs text-slate-400">
            <span className="flex items-center gap-1">
              <FileText className="w-3.5 h-3.5" />
              PDF, DOCX, TXT
            </span>
            <span>•</span>
            <span>Maximum 5MB</span>
          </div>
        </div>
      </div>
    </div>
  );
}
