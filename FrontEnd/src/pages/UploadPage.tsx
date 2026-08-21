import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, ShieldCheck, Zap, Target, FileText, ArrowRight } from 'lucide-react';
import UploadDropzone from '../components/UploadDropzone';
import FilePreview from '../components/FilePreview';
import JobDescriptionInput from '../components/JobDescriptionInput';
import AnalyzeButton from '../components/AnalyzeButton';
import { validateFile } from '../utils/fileValidation';
import { useAnalysis } from '../hooks/useAnalysis';
import { useToast } from '../hooks/useToast';

export default function UploadPage() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { setFileName, setHasJobDescription } = useAnalysis();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [jobDescription, setJobDescription] = useState('');
  const [fileError, setFileError] = useState<string | null>(null);

  const handleFileSelect = (file: File) => {
    const validation = validateFile(file);
    if (!validation.valid) {
      setFileError(validation.error || 'Invalid file');
      toast(validation.error || 'Invalid file format', 'error');
      return;
    }
    setFileError(null);
    setSelectedFile(file);
    toast(`Loaded ${file.name}`, 'success');
  };

  const handleLoadSample = (sampleName: string, sampleJD: string) => {
    const sampleFile = new File(['Sample resume content'], sampleName, { type: 'application/pdf' });
    setSelectedFile(sampleFile);
    setJobDescription(sampleJD);
    setFileError(null);
    toast(`Loaded sample resume: ${sampleName}`, 'info');
  };

  const handleFileRemove = () => {
    setSelectedFile(null);
    setFileError(null);
    toast('File removed', 'info');
  };

  const handleAnalyze = () => {
    if (!selectedFile) return;

    // Save context state for analysis flow
    setFileName(selectedFile.name);
    setHasJobDescription(jobDescription.trim().length > 0);

    // Navigate to /analyzing
    navigate('/analyzing', {
      state: {
        fileName: selectedFile.name,
        fileSize: selectedFile.size,
        hasJobDescription: jobDescription.trim().length > 0,
        jobDescription: jobDescription.trim(),
      },
    });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8 animate-fade-in">
      {/* Header Section */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Next-Gen Resume Intelligence</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Analyze your resume smarter.
        </h1>
        <p className="text-sm sm:text-base text-slate-500 max-w-2xl mx-auto leading-relaxed">
          Upload your resume and get an AI-powered analysis of your skills, experience, ATS compatibility, and improvement areas.
        </p>
      </div>

      {/* Main Upload & Configuration Card */}
      <div className="bg-white rounded-3xl border border-slate-100 p-6 sm:p-8 shadow-sm space-y-6">
        {/* Upload Dropzone or File Preview */}
        {!selectedFile ? (
          <div className="space-y-3">
            <UploadDropzone
              onFileSelect={handleFileSelect}
              error={fileError}
              hasFile={false}
            />

            {/* Quick Sample Selector */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="text-xs font-semibold text-slate-500 flex items-center gap-1">
                <FileText className="w-3.5 h-3.5 text-indigo-500" />
                <span>Or try a sample:</span>
              </span>
              <button
                type="button"
                onClick={() =>
                  handleLoadSample(
                    'Chinmayi_Bharambe_Resume.pdf',
                    'Looking for a Frontend Developer with 3+ years experience in React, JavaScript, TypeScript, and modern CSS frameworks.'
                  )
                }
                className="text-xs font-medium px-2.5 py-1 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 transition-colors border border-indigo-100 inline-flex items-center gap-1"
              >
                <span>Chinmayi (Frontend Dev)</span>
                <ArrowRight className="w-3 h-3" />
              </button>
              <button
                type="button"
                onClick={() =>
                  handleLoadSample(
                    'Aarav_Sharma_Resume.pdf',
                    'Senior Full Stack Engineer proficient in React, Node.js, TypeScript, AWS, and Docker containerization.'
                  )
                }
                className="text-xs font-medium px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors border border-slate-200 inline-flex items-center gap-1"
              >
                <span>Aarav (Senior Eng)</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </div>
        ) : (
          <FilePreview file={selectedFile} onRemove={handleFileRemove} />
        )}

        {/* Optional Job Description */}
        <JobDescriptionInput
          value={jobDescription}
          onChange={setJobDescription}
        />

        {/* Action Button */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <span>Files are encrypted and processed securely.</span>
          </div>

          <AnalyzeButton
            disabled={!selectedFile}
            onClick={handleAnalyze}
          />
        </div>
      </div>

      {/* Value Proposition Highlights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs flex items-start gap-3.5">
          <div className="w-9 h-9 rounded-xl bg-indigo-50 flex items-center justify-center flex-shrink-0">
            <Zap className="w-4 h-4 text-indigo-600" />
          </div>
          <div>
            <h4 className="text-sm font-semibold text-slate-800">Instant Scoring</h4>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">
              Overall score and breakdown across skills, experience, and formatting.
            </p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs flex items-start gap-3.5">
          <div className="w-9 h-9 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0">
            <ShieldCheck className="w-4 h-4 text-blue-600" />
          </div>
          <div>
            <h4 className="text-sm font-semibold text-slate-800">ATS Verification</h4>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">
              Readability checks ensure applicant tracking systems parse your content.
            </p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs flex items-start gap-3.5">
          <div className="w-9 h-9 rounded-xl bg-purple-50 flex items-center justify-center flex-shrink-0">
            <Target className="w-4 h-4 text-purple-600" />
          </div>
          <div>
            <h4 className="text-sm font-semibold text-slate-800">Keyword Gap Match</h4>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">
              Identify missing keywords when matched against your target job role.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
