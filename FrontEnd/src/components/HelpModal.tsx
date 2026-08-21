import { X, HelpCircle, CheckCircle2, ShieldCheck, Zap, BookOpen, MessageSquare } from 'lucide-react';

interface HelpModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function HelpModal({ isOpen, onClose }: HelpModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity" onClick={onClose} />

      {/* Modal Card */}
      <div className="relative bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-slate-100 max-h-[90vh] overflow-y-auto z-10 animate-scale-in">
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600 flex-shrink-0">
              <HelpCircle className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-800">Help & Support Guide</h2>
              <p className="text-xs text-slate-500 mt-0.5">Learn how ResumeIQ evaluates resumes and scores compatibility</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-6 pt-5">
          {/* FAQ 1 */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-800">
              <ShieldCheck className="w-4 h-4 text-indigo-600" />
              <span>How does ATS compatibility scoring work?</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pl-6">
              ATS (Applicant Tracking System) scoring evaluates whether standard automated parsers can extract section headers, dates, job titles, and contact information without layout distortions, tables, or unreadable graphics.
            </p>
          </div>

          {/* FAQ 2 */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-800">
              <Zap className="w-4 h-4 text-emerald-600" />
              <span>How can I reach an 85+ score?</span>
            </div>
            <ul className="text-xs sm:text-sm text-slate-600 leading-relaxed space-y-1.5 pl-6">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
                <span>Provide a target Job Description to enable keyword matching.</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
                <span>Quantify achievements using metrics (%, $, user volume).</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
                <span>Use standard headers: Summary, Experience, Education, Skills.</span>
              </li>
            </ul>
          </div>

          {/* FAQ 3 */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-800">
              <BookOpen className="w-4 h-4 text-purple-600" />
              <span>What file formats are supported?</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pl-6">
              PDF (.pdf), Microsoft Word (.docx), and Plain Text (.txt) files up to 5MB in size are supported. PDF is recommended for preserving visual formatting.
            </p>
          </div>

          {/* Contact Box */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <MessageSquare className="w-5 h-5 text-slate-500" />
              <div>
                <p className="text-xs font-semibold text-slate-700">Need personalized feedback?</p>
                <p className="text-xs text-slate-500">Contact our career advisory support team</p>
              </div>
            </div>
            <button
              onClick={() => {
                alert('Support simulated: Email sent to support@resumeiq.ai');
                onClose();
              }}
              className="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-900 text-white hover:bg-slate-800 transition-colors flex-shrink-0"
            >
              Get Help
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
