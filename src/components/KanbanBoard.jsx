import React, { useState } from 'react';
import { AlertTriangle, X } from 'lucide-react';

const COLS = [
  { id: 'backlog', label: 'Backlog' },
  { id: 'todo', label: 'To Do' },
  { id: 'inprogress', label: 'In Progress (WIP 3)' },
  { id: 'done', label: 'Done' }
];

export default function KanbanBoard({ projectName, cards, onMoveCard }) {
  const [search, setSearch] = useState('');
  const [priority, setPriority] = useState('All');
  const [activeCard, setActiveCard] = useState(null);

  const filtered = cards.filter((c) => {
    const matchesQ = !search || c.title.toLowerCase().includes(search.toLowerCase());
    const matchesP = priority === 'All' || c.priority === priority;
    return matchesQ && matchesP;
  });

  const wipCount = cards.filter((c) => c.col === 'inprogress').length;

  return (
    <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">{projectName} — Sprint Board</h1>
          <p className="text-xs text-slate-500">Click any ticket to inspect acceptance criteria and move across columns.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter tickets..."
            className="px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-xs"
          />
          {['All', 'High', 'Medium', 'Low'].map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPriority(p)}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold ${priority === p ? 'bg-indigo-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'}`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {wipCount > 3 && (
        <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-500/15 border border-amber-300 dark:border-amber-500/40 text-xs font-semibold text-amber-800 dark:text-amber-200 flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 shrink-0" /> WIP Limit Exceeded ({wipCount}/3 in progress) — swarm to finish before pulling new work!
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {COLS.map((col) => {
          const colCards = filtered.filter((c) => c.col === col.id);
          return (
            <div key={col.id} className="rounded-2xl bg-slate-100/70 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 p-3.5 space-y-2.5">
              <div className="flex items-center justify-between text-xs font-bold text-slate-700 dark:text-slate-300">
                <span>{col.label}</span>
                <span className="px-2 py-0.5 rounded-full bg-white dark:bg-slate-800">{colCards.length}</span>
              </div>
              {colCards.map((card) => (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => setActiveCard(card)}
                  className="w-full text-left p-3 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 hover:border-indigo-400 space-y-1.5"
                >
                  <div className="flex items-center justify-between text-[10px] font-bold">
                    <span className="text-indigo-600 dark:text-indigo-400">{card.id}</span>
                    <span className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800">{card.priority}</span>
                  </div>
                  <div className="text-xs font-semibold text-slate-900 dark:text-white">{card.title}</div>
                  <div className="text-[11px] text-slate-500">{card.pts} pts • {card.owner}</div>
                </button>
              ))}
            </div>
          );
        })}
      </div>

      {activeCard && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-indigo-600">{activeCard.id}</span>
              <button type="button" onClick={() => setActiveCard(null)}><X className="w-4 h-4" /></button>
            </div>
            <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">{activeCard.title}</h3>
            <p className="text-xs text-slate-600 dark:text-slate-300">{activeCard.desc || 'Deliverable user story with sprint acceptance criteria.'}</p>
            <div className="space-y-1.5">
              <div className="text-xs font-semibold text-slate-500">Move to Column:</div>
              <div className="grid grid-cols-2 gap-2">
                {COLS.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => { onMoveCard(activeCard.id, c.id); setActiveCard(null); }}
                    className={`py-2 px-3 rounded-xl text-xs font-semibold border ${activeCard.col === c.id ? 'bg-indigo-600 text-white border-indigo-600' : 'border-slate-300 dark:border-slate-700'}`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
