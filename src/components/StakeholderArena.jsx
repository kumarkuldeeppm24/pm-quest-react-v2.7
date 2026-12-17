import React, { useState } from 'react';
import { Mic, Copy, CheckCircle2, ArrowLeft } from 'lucide-react';
import { STAKEHOLDER_SCENARIOS } from '../data/questData';

export default function StakeholderArena({ completedIds, onCompleteScenario, onCopyText }) {
  const [activeId, setActiveId] = useState(null);
  const [turnIdx, setTurnIdx] = useState(0);
  const [history, setHistory] = useState([]);

  const active = STAKEHOLDER_SCENARIOS.find((s) => s.id === activeId);

  if (!active) {
    return (
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 space-y-5">
        <div>
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300">Multi-Turn Executive Pushback</span>
          <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white mt-1">Stakeholder Arena</h1>
          <p className="text-xs text-slate-500 mt-1">Handle tough real-world stakeholder negotiations and unlock structured STAR interview talking points.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {STAKEHOLDER_SCENARIOS.map((sc) => {
            const done = completedIds.includes(sc.id);
            return (
              <div key={sc.id} className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-rose-600 dark:text-rose-400 inline-flex items-center gap-1"><Mic className="w-3.5 h-3.5" /> {sc.role}</span>
                    {done && <span className="text-xs font-bold text-emerald-600 inline-flex items-center gap-1"><CheckCircle2 className="w-3.5 h-3.5" /> Mastered</span>}
                  </div>
                  <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white mt-1.5">{sc.title}</h2>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">{sc.summary}</p>
                </div>
                <button
                  type="button"
                  onClick={() => { setActiveId(sc.id); setTurnIdx(0); setHistory([]); }}
                  className="w-full py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold"
                >
                  {done ? 'Practice Again' : 'Start Negotiation'}
                </button>
              </div>
            );
          })}
        </div>
      </main>
    );
  }

  const finished = turnIdx >= active.turns.length;
  const turn = active.turns[turnIdx];

  const handleChoose = (ch) => {
    const isFinal = turnIdx >= active.turns.length - 1;
    setHistory((h) => [...h, { prompt: turn.prompt, choiceText: ch.text, reply: isFinal ? ch.feedback : ch.pushback, score: ch.score }]);
    setTurnIdx((i) => i + 1);
    if (isFinal) onCompleteScenario(active, ch);
  };

  return (
    <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-6 space-y-5">
      <button type="button" onClick={() => setActiveId(null)} className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300">
        <ArrowLeft className="w-4 h-4" /> All Arena Scenarios
      </button>

      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 space-y-4">
        <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">{active.title}</h1>

        {history.map((h, i) => (
          <div key={i} className="space-y-2 border-l-2 border-rose-500 pl-3 text-xs">
            <p className="text-slate-500"><strong>Stakeholder:</strong> {h.prompt}</p>
            <p className="text-indigo-700 dark:text-indigo-300"><strong>You:</strong> {h.choiceText}</p>
            <p className="text-slate-800 dark:text-slate-200"><strong>Response:</strong> {h.reply}</p>
          </div>
        ))}

        {!finished && turn && (
          <div className="space-y-3 pt-2">
            <div className="p-4 rounded-xl bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/30 text-sm text-slate-900 dark:text-white">
              <strong>{active.role}:</strong> "{turn.prompt}"
            </div>
            <div className="space-y-2">
              {turn.choices.map((ch) => (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => handleChoose(ch)}
                  className="w-full text-left p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 hover:border-rose-400 text-xs text-slate-800 dark:text-slate-200"
                >
                  {ch.text}
                </button>
              ))}
            </div>
          </div>
        )}

        {finished && (
          <div className="p-5 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/30 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">STAR Interview Talking Points Unlocked</span>
              <button
                type="button"
                onClick={() => onCopyText(`Interview Question: ${active.interviewQuestion}\nS: ${active.star.situation}\nT: ${active.star.task}\nA: ${active.star.action}\nR: ${active.star.result}`)}
                className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold inline-flex items-center gap-1"
              >
                <Copy className="w-3.5 h-3.5" /> Copy STAR
              </button>
            </div>
            <div className="text-xs space-y-1 text-slate-700 dark:text-slate-200">
              <p><strong>Situation:</strong> {active.star.situation}</p>
              <p><strong>Task:</strong> {active.star.task}</p>
              <p><strong>Action:</strong> {active.star.action}</p>
              <p><strong>Result:</strong> {active.star.result}</p>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
