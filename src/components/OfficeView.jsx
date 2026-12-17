import React, { useState } from 'react';
import { CheckCircle2, Play, HelpCircle, X } from 'lucide-react';
import { PM_PROJECTS, PDM_PROJECTS, PM_LEVELS_MAP, PDM_LEVELS_MAP } from '../data/questData';

export default function OfficeView({ track, trackData, onSelectProject, onStartMission }) {
  const [guideLevel, setGuideLevel] = useState(null);
  const isPM = track === 'pm';
  const projects = isPM ? PM_PROJECTS : PDM_PROJECTS;
  const activeProj = projects.find((p) => p.id === trackData.activeProjectId) || projects[0];
  const levels = (isPM ? PM_LEVELS_MAP : PDM_LEVELS_MAP)[activeProj.id] || [];
  const completedIds = trackData.completedByProject[activeProj.id] || [];

  return (
    <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Industry Switcher */}
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              {activeProj.name} <span className="text-sm font-semibold text-indigo-600 dark:text-indigo-400">({activeProj.industry})</span>
            </h1>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">{activeProj.summary}</p>
          </div>
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300">
            {completedIds.length} / {levels.length} Modules Completed
          </span>
        </div>

        <div className="flex flex-wrap gap-2 pt-2">
          {projects.map((p) => (
            <button
              key={p.id}
              type="button"
              disabled={!p.active}
              onClick={() => onSelectProject(p.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${
                p.id === activeProj.id
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : p.active
                    ? 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-indigo-400'
                    : 'bg-slate-100 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-400 cursor-not-allowed'
              }`}
            >
              {p.name} {!p.active && '(Soon)'}
            </button>
          ))}
        </div>
      </section>

      {/* Level / Module Cards */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {levels.map((lv) => {
          const done = completedIds.includes(lv.id);
          return (
            <div key={lv.id} className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                    Level {lv.id}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {done && <CheckCircle2 className="w-4 h-4 text-emerald-500" />}
                    <button
                      type="button"
                      onClick={() => setGuideLevel(lv)}
                      title="Open Level Guide"
                      className="p-1 rounded-lg text-slate-400 hover:text-indigo-500 hover:bg-slate-100 dark:hover:bg-slate-800"
                    >
                      <HelpCircle className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">{lv.title}</h2>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">{lv.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => onStartMission(lv.id)}
                className="w-full py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5"
              >
                <Play className="w-3.5 h-3.5" /> {done ? 'Replay Module' : 'Start Module'}
              </button>
            </div>
          );
        })}
      </section>

      {/* Level Guide Drawer */}
      {guideLevel && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 flex justify-end">
          <div className="w-full max-w-md bg-white dark:bg-slate-900 h-full p-6 overflow-y-auto shadow-2xl border-l border-slate-200 dark:border-slate-800 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">Level {guideLevel.id} Guide</h3>
              <button type="button" onClick={() => setGuideLevel(null)} className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="text-sm font-semibold text-indigo-600 dark:text-indigo-400">{guideLevel.title}</div>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{guideLevel.guide?.overview || guideLevel.subtitle}</p>
            {guideLevel.guide?.concepts && (
              <div className="space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500">Key Concepts</div>
                <ul className="list-disc pl-4 space-y-1 text-xs text-slate-700 dark:text-slate-300">
                  {guideLevel.guide.concepts.map((c, i) => <li key={i}>{c}</li>)}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
