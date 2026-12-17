import React from 'react';
import { Lock } from 'lucide-react';

export default function RiceLab({ projectName, items, evaluation, onUpdateItem, onLockRoadmap }) {
  const ranked = [...items]
    .map((f) => ({
      ...f,
      score: Math.round((f.reach * f.impact * (f.confidence / 100)) / Math.max(1, f.effort))
    }))
    .sort((a, b) => b.score - a.score);

  return (
    <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">{projectName} — RICE Prioritization Lab</h1>
          <p className="text-xs text-slate-500">Adjust Reach, Impact, Confidence, and Effort to rank your Top 3 Q1 bets.</p>
        </div>
        <button
          type="button"
          onClick={() => onLockRoadmap(ranked)}
          className="px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold inline-flex items-center gap-1.5"
        >
          <Lock className="w-3.5 h-3.5" /> Lock &amp; Evaluate Q1 Roadmap
        </button>
      </div>

      {evaluation && (
        <div className={`p-4 rounded-2xl border text-xs ${evaluation.strong ? 'bg-emerald-50 dark:bg-emerald-500/10 border-emerald-300 dark:border-emerald-500/40 text-emerald-900 dark:text-emerald-200' : 'bg-amber-50 dark:bg-amber-500/10 border-amber-300 dark:border-amber-500/40 text-amber-900 dark:text-amber-200'}`}>
          <div className="font-bold text-sm">{evaluation.headline}</div>
          <p className="mt-1">{evaluation.detail}</p>
        </div>
      )}

      <div className="space-y-3">
        {ranked.map((item, idx) => (
          <div key={item.id} className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
            <div className="lg:col-span-4">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-lg bg-violet-600 text-white text-xs font-bold flex items-center justify-center">#{idx + 1}</span>
                <span className="text-sm font-bold text-slate-900 dark:text-white">{item.name}</span>
              </div>
              <p className="text-xs text-slate-500 mt-1">{item.desc}</p>
            </div>
            <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              {[
                { key: 'reach', label: 'Reach', min: 1, max: 100, step: 5 },
                { key: 'impact', label: 'Impact', min: 0.5, max: 3, step: 0.5 },
                { key: 'confidence', label: 'Conf %', min: 20, max: 100, step: 10 },
                { key: 'effort', label: 'Effort', min: 1, max: 10, step: 1 }
              ].map((f) => (
                <label key={f.key} className="space-y-1">
                  <span className="text-[11px] font-semibold text-slate-500">{f.label}: <strong>{item[f.key]}</strong></span>
                  <input
                    type="range"
                    min={f.min}
                    max={f.max}
                    step={f.step}
                    value={item[f.key]}
                    onChange={(e) => onUpdateItem(item.id, f.key, Number(e.target.value))}
                    className="w-full accent-violet-600"
                  />
                </label>
              ))}
            </div>
            <div className="lg:col-span-2 text-right">
              <div className="text-[10px] uppercase font-bold text-slate-400">RICE Score</div>
              <div className="font-display text-2xl font-bold text-violet-600 dark:text-violet-400">{item.score}</div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
