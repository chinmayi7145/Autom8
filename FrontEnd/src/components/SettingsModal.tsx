import { useState } from 'react';
import { X, Settings, Sliders, Link, Bell, CheckCircle2, RotateCcw } from 'lucide-react';
import { useToast } from '../hooks/useToast';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SettingsModal({ isOpen, onClose }: SettingsModalProps) {
  const { toast } = useToast();
  const [webhookUrl, setWebhookUrl] = useState('');
  const [sensitivity, setSensitivity] = useState<'standard' | 'strict' | 'lenient'>('standard');
  const [industry, setIndustry] = useState('tech');
  const [autoDownload, setAutoDownload] = useState(false);

  if (!isOpen) return null;

  const handleSave = () => {
    toast('Settings saved successfully', 'success');
    onClose();
  };

  const handleTestWebhook = () => {
    if (!webhookUrl.trim()) {
      toast('Please enter a webhook URL first', 'warning');
      return;
    }
    toast(`Connected to webhook simulator (${webhookUrl.slice(0, 25)}...)`, 'info');
  };

  const handleReset = () => {
    setWebhookUrl('');
    setSensitivity('standard');
    setIndustry('tech');
    setAutoDownload(false);
    toast('Settings reset to default mock mode', 'info');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity" onClick={onClose} />

      {/* Modal Card */}
      <div className="relative bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-slate-100 max-h-[90vh] overflow-y-auto z-10 animate-scale-in">
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600 flex-shrink-0">
              <Settings className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-800">Application Settings</h2>
              <p className="text-xs text-slate-500 mt-0.5">Customize scoring parameters and integration endpoints</p>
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
          {/* n8n Webhook Endpoint Integration */}
          <div className="space-y-2.5">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-800">
              <Link className="w-4 h-4 text-indigo-600" />
              <span>n8n Webhook Endpoint</span>
            </div>
            <p className="text-xs text-slate-500">
              Optional endpoint for live n8n workflow integration. If empty, the frontend operates in mock simulation mode.
            </p>
            <div className="flex gap-2">
              <input
                type="text"
                value={webhookUrl}
                onChange={(e) => setWebhookUrl(e.target.value)}
                placeholder="https://your-n8n.instance/webhook/analyze"
                className="flex-1 px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-300 transition-all"
              />
              <button
                onClick={handleTestWebhook}
                className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors"
              >
                Test
              </button>
            </div>
          </div>

          {/* Scoring Sensitivity */}
          <div className="space-y-2.5">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-800">
              <Sliders className="w-4 h-4 text-indigo-600" />
              <span>Scoring Sensitivity</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {(['lenient', 'standard', 'strict'] as const).map((mode) => (
                <button
                  key={mode}
                  onClick={() => setSensitivity(mode)}
                  className={`py-2 px-3 rounded-xl text-xs font-semibold capitalize border transition-all ${
                    sensitivity === mode
                      ? 'bg-indigo-50 border-indigo-200 text-indigo-700 shadow-xs'
                      : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>

          {/* Target Industry Preference */}
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-800 block">Default Industry Focus</label>
            <select
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            >
              <option value="tech">Technology & Software Engineering</option>
              <option value="data">Data Science & Analytics</option>
              <option value="design">UI/UX & Product Design</option>
              <option value="finance">Finance & Banking</option>
              <option value="marketing">Marketing & Sales</option>
            </select>
          </div>

          {/* Toggles */}
          <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Bell className="w-4 h-4 text-slate-400" />
              <div>
                <p className="text-xs font-semibold text-slate-700">Auto-prompt report download</p>
                <p className="text-[11px] text-slate-400">Offer PDF download immediately after analysis</p>
              </div>
            </div>
            <input
              type="checkbox"
              checked={autoDownload}
              onChange={(e) => setAutoDownload(e.target.checked)}
              className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 cursor-pointer"
            />
          </div>

          {/* Action buttons */}
          <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
            <button
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium text-slate-500 hover:text-slate-800 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Defaults</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                onClick={onClose}
                className="px-4 py-2 rounded-xl text-xs font-medium text-slate-600 hover:bg-slate-100 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl text-xs font-semibold bg-indigo-600 hover:bg-indigo-700 text-white shadow-xs transition-all"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Save Changes</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
