import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function MissionView({ level, onBack, onDecision, onComplete }) {
  const [stepIdx, setStepIdx] = useState(0);
  const [feedback, setFeedback] = useState(null);

  if (!level) return null;
  const step = level.steps[stepIdx];
  const isLast = stepIdx >= level.steps.length - 1;

  const handlePick = (choice) => {
    if (feedback) return;
    setFeedback(choice);
    onDecision(choice);
  };

  const handleNext = () => {
    if (!isLast) {
      setStepIdx((i) => i + 1);
      setFeedback(null);
    } else {
      onComplete(level);
    }
  };

  return (
    <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-6 space-y-5">
      <div className="flex items-center justify-between gap-2">
        <button type="button" onClick={onBack} className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-indigo-500">
          <ArrowLeft className="w-4 h-4" /> Back to Office
        </button>
        <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
          Step {stepIdx + 1} of {level.steps.length}
        </span>
      </div>

      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 space-y-5">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">Level {level.id} • {level.title}</span>
          <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white mt-1">{step.speaker || 'Workplace Situation'}</h1>
          <p className="mt-2 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{step.prompt}</p>
        </div>

        <div className="space-y-2.5">
          {step.choices.map((ch) => {
            const selected = feedback?.id === ch.id;
            return (
              <button
                key={ch.id}
                type="button"
                disabled={Boolean(feedback)}
                onClick={() => handlePick(ch)}
                className={`w-full text-left p-4 rounded-xl border transition-all ${
                  selected
                    ? 'bg-indigo-50 dark:bg-indigo-500/15 border-indigo-500 ring-2 ring-indigo-500/25'
                    : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 hover:border-indigo-400 disabled:opacity-60'
                }`}
              >
                <div className="text-sm font-medium text-slate-900 dark:text-white">{ch.text}</div>
              </button>
            );
          })}
        </div>

        {feedback && (
          <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/30 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300 inline-flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4" /> Decision Outcome (+{feedback.pts} pts • +{feedback.xp} XP)
              </span>
            </div>
            <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed">{feedback.feedback}</p>
            <button
              type="button"
              onClick={handleNext}
              className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-1.5"
            >
              {isLast ? 'Complete Module' : 'Next Situation'} <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
