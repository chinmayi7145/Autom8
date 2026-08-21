import { NavLink, useLocation } from 'react-router-dom';
import {
  FileSearch,
  History,
  Users,
  HelpCircle,
  Settings,
  Brain,
  Menu,
  X,
} from 'lucide-react';
import { useState } from 'react';

const navItems = [
  { to: '/', label: 'Analyze Resume', icon: FileSearch },
  { to: '/history', label: 'History', icon: History },
  { to: '/recruiter', label: 'Recruiter Mode', icon: Users },
];

interface MobileNavProps {
  onOpenHelp: () => void;
  onOpenSettings: () => void;
}

export default function MobileNav({ onOpenHelp, onOpenSettings }: MobileNavProps) {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="lg:hidden">
      {/* Top header */}
      <header className="flex items-center justify-between px-4 py-3 bg-slate-900 text-white">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
            <Brain className="w-4 h-4 text-white" />
          </div>
          <div>
            <h1 className="text-base font-bold tracking-tight leading-none">ResumeIQ</h1>
            <p className="text-[10px] text-slate-400">AI Resume Analyzer</p>
          </div>
        </div>
        <button
          onClick={() => setOpen(!open)}
          className="p-2 rounded-lg hover:bg-slate-800 transition-colors"
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </header>

      {/* Drawer overlay */}
      {open && (
        <>
          <div
            className="fixed inset-0 bg-black/50 z-40"
            onClick={() => setOpen(false)}
          />
          <div className="fixed top-0 right-0 w-72 h-full bg-slate-900 text-white z-50 flex flex-col shadow-2xl animate-slide-in">
            {/* Drawer header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-700/50">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-xs font-bold">
                  CB
                </div>
                <div>
                  <p className="text-sm font-medium">Chinmayi B.</p>
                  <p className="text-xs text-slate-400">chinmayi@email.com</p>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="p-1.5 rounded-lg hover:bg-slate-800 transition-colors"
                aria-label="Close menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Nav items */}
            <nav className="flex-1 px-3 py-4 space-y-1">
              {navItems.map(({ to, label, icon: Icon }) => {
                const isActive =
                  to === '/'
                    ? location.pathname === '/' || location.pathname === '/analyzing' || location.pathname === '/results'
                    : location.pathname.startsWith(to);

                return (
                  <NavLink
                    key={to}
                    to={to}
                    onClick={() => setOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                      isActive
                        ? 'bg-indigo-600/20 text-indigo-300'
                        : 'text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    <Icon className={`w-5 h-5 ${isActive ? 'text-indigo-400' : 'text-slate-400'}`} />
                    <span>{label}</span>
                  </NavLink>
                );
              })}
            </nav>

            {/* Bottom items */}
            <div className="px-3 py-3 border-t border-slate-700/50 space-y-1">
              <button
                onClick={() => {
                  setOpen(false);
                  onOpenHelp();
                }}
                className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-slate-400 hover:bg-slate-800 hover:text-white transition-all w-full"
              >
                <HelpCircle className="w-5 h-5" />
                <span>Help</span>
              </button>
              <button
                onClick={() => {
                  setOpen(false);
                  onOpenSettings();
                }}
                className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-slate-400 hover:bg-slate-800 hover:text-white transition-all w-full"
              >
                <Settings className="w-5 h-5" />
                <span>Settings</span>
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
