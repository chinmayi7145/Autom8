import { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { CheckCircle2, AlertTriangle, Info, X } from 'lucide-react';

export interface Toast {
  id: string;
  message: string;
  type?: 'success' | 'warning' | 'info' | 'error';
  duration?: number;
}

interface ToastContextType {
  toast: (message: string, type?: 'success' | 'warning' | 'info' | 'error') => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const toast = useCallback((message: string, type: 'success' | 'warning' | 'info' | 'error' = 'success') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);

    setTimeout(() => {
      removeToast(id);
    }, 4000);
  }, [removeToast]);

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      {/* Toast container */}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
        {toasts.map((t) => {
          let icon = <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />;
          let bg = 'bg-white border-emerald-200 text-slate-800';

          if (t.type === 'warning') {
            icon = <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0" />;
            bg = 'bg-white border-amber-200 text-slate-800';
          } else if (t.type === 'error') {
            icon = <AlertTriangle className="w-4 h-4 text-red-600 flex-shrink-0" />;
            bg = 'bg-white border-red-200 text-slate-800';
          } else if (t.type === 'info') {
            icon = <Info className="w-4 h-4 text-indigo-600 flex-shrink-0" />;
            bg = 'bg-white border-indigo-200 text-slate-800';
          }

          return (
            <div
              key={t.id}
              className={`pointer-events-auto flex items-center justify-between gap-3 px-4 py-3 rounded-xl border shadow-lg animate-slide-up ${bg}`}
            >
              <div className="flex items-center gap-2.5">
                {icon}
                <span className="text-xs font-medium">{t.message}</span>
              </div>
              <button
                onClick={() => removeToast(t.id)}
                className="text-slate-400 hover:text-slate-600 transition-colors p-1"
                aria-label="Close notification"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
}
