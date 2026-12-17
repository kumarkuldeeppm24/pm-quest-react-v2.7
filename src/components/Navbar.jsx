import React from 'react';
import { Sun, Moon, GraduationCap, LayoutDashboard, Briefcase, Kanban, Sliders, Mic, User } from 'lucide-react';

export default function Navbar({
  view,
  track,
  theme,
  userProfile,
  onToggleTheme,
  onRequestExit,
  onSwitchTrack,
  onNav,
  onStartExam,
  onEditProfile
}) {
  const isPM = track === 'pm';

  return (
    <header className="sticky top-0 z-30 bg-white/90 dark:bg-slate-950/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        <button type="button" onClick={onRequestExit} className="flex items-center gap-2.5 text-left group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white font-display font-bold text-lg flex items-center justify-center shadow-sm">
            PQ
          </div>
          <div>
            <div className="font-display font-bold text-lg leading-none text-slate-900 dark:text-white">PM Quest</div>
            <div className="text-[10px] font-semibold tracking-wider uppercase text-slate-500 dark:text-slate-400">
              React Edition • v2.7
            </div>
          </div>
        </button>

        {view !== 'home' && (
          <nav className="hidden md:flex items-center gap-1">
            <div className="flex items-center p-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 mr-2">
              <button
                type="button"
                onClick={() => onSwitchTrack('pm')}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-colors ${isPM ? 'bg-indigo-600 text-white' : 'text-slate-600 dark:text-slate-400'}`}
              >
                PM
              </button>
              <button
                type="button"
                onClick={() => onSwitchTrack('pdm')}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-colors ${!isPM ? 'bg-violet-600 text-white' : 'text-slate-600 dark:text-slate-400'}`}
              >
                PdM
              </button>
            </div>

            <button
              type="button"
              onClick={() => onNav('office')}
              className={`px-3 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 ${view === 'office' || view === 'mission' ? 'bg-indigo-50 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
            >
              <Briefcase className="w-3.5 h-3.5" /> Office
            </button>

            {isPM ? (
              <button
                type="button"
                onClick={() => onNav('board')}
                className={`px-3 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 ${view === 'board' ? 'bg-indigo-50 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
              >
                <Kanban className="w-3.5 h-3.5" /> Sprint Board
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onNav('lab')}
                className={`px-3 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 ${view === 'lab' ? 'bg-violet-50 dark:bg-violet-500/15 text-violet-700 dark:text-violet-300' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
              >
                <Sliders className="w-3.5 h-3.5" /> RICE Lab
              </button>
            )}

            <button
              type="button"
              onClick={() => onNav('arena')}
              className={`px-3 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 ${view === 'arena' ? 'bg-rose-50 dark:bg-rose-500/15 text-rose-700 dark:text-rose-300' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
            >
              <Mic className="w-3.5 h-3.5" /> Arena
            </button>

            <button
              type="button"
              onClick={() => onStartExam(track, 'full', 'adaptive')}
              className={`px-3 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 ${view === 'exam' ? 'bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
            >
              <GraduationCap className="w-3.5 h-3.5" /> Assessments
            </button>

            <button
              type="button"
              onClick={() => onNav('dashboard')}
              className={`px-3 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 ${view === 'dashboard' ? 'bg-indigo-50 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
            >
              <LayoutDashboard className="w-3.5 h-3.5" /> Dashboard
            </button>
          </nav>
        )}

        <div className="flex items-center gap-2">
          {userProfile?.name && (
            <button
              type="button"
              onClick={onEditProfile}
              title={`Signed in as ${userProfile.name} (${userProfile.email})`}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-indigo-400"
            >
              <User className="w-3.5 h-3.5 text-indigo-500" />
              <span className="max-w-[120px] truncate">{userProfile.name}</span>
            </button>
          )}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle theme"
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </header>
  );
}
