import React, { useState } from 'react';
import { Sparkles, ArrowRight, Play, Mic, Quote } from 'lucide-react';
import { PM_PROJECTS, PDM_PROJECTS, ASSESSMENT_TOPICS, QUOTES } from '../data/questData';

export default function HomeView({
  assessmentHistory,
  skippedAssessments,
  onEnterTrack,
  onLaunchKnowledgeCheck,
  onLaunchArena
}) {
  const [quizTrack, setQuizTrack] = useState('pm');
  const [quizTopic, setQuizTopic] = useState('full');
  const [quizDiff, setQuizDiff] = useState('adaptive');

  const topics = ASSESSMENT_TOPICS[quizTrack] || [];

  return (
    <main className="flex-1">
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-8 text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-100 dark:bg-indigo-500/15 border border-indigo-200 dark:border-indigo-500/30 text-indigo-700 dark:text-indigo-300 text-xs font-semibold tracking-wide mb-5">
          <Sparkles className="w-3.5 h-3.5" /> 7 Playable Industries • Stakeholder Arena • 16-Topic Adaptive Assessments
        </div>
        <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-slate-900 dark:text-white">
          Master Management <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600 dark:from-indigo-400 dark:to-violet-400">By Playing</span>
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-base sm:text-lg text-slate-600 dark:text-slate-300">
          Build real cross-industry PM &amp; PdM experience through hands-on simulations, WIP-limited Kanban boards, RICE labs, and realistic decision assessments.
        </p>
        <div className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
          <Quote className="w-4 h-4 text-indigo-500 shrink-0" />
          <span className="italic">"{QUOTES[0]}"</span>
        </div>
      </section>

      {/* Dual Path Selection */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300">AGILE DELIVERY TRACK</span>
                <span className="text-xs font-medium text-slate-500">4 Live Industries • 19 Levels</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">PM Quest</h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                Lead projects across <strong>E-Commerce</strong>, <strong>FinTech</strong>, <strong>HealthTech</strong>, and <strong>EdTech</strong> with live WIP-limited Kanban boards.
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {PM_PROJECTS.filter((p) => p.active).map((p) => (
                  <span key={p.id} className="px-2.5 py-1 rounded-md text-[11px] font-semibold bg-indigo-50 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300">
                    {p.industry}: {p.name.split(' ')[0]}
                  </span>
                ))}
              </div>
            </div>
            <div className="mt-6 pt-5 border-t border-slate-200 dark:border-slate-800">
              <button
                type="button"
                onClick={() => onEnterTrack('pm')}
                className="w-full py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm transition-colors flex items-center justify-center gap-2"
              >
                Start Project Management Path <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300">PRODUCT STRATEGY TRACK</span>
                <span className="text-xs font-medium text-slate-500">3 Live Industries • 14 Scenarios</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">PdM Quest</h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                Drive strategy across <strong>Consumer Health</strong>, <strong>B2B PLG SaaS</strong>, and <strong>Climate Tech</strong> with interactive RICE prioritization labs.
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {PDM_PROJECTS.filter((p) => p.active).map((p) => (
                  <span key={p.id} className="px-2.5 py-1 rounded-md text-[11px] font-semibold bg-violet-50 dark:bg-violet-500/15 text-violet-700 dark:text-violet-300">
                    {p.industry}: {p.name.split(' ')[0]}
                  </span>
                ))}
              </div>
            </div>
            <div className="mt-6 pt-5 border-t border-slate-200 dark:border-slate-800">
              <button
                type="button"
                onClick={() => onEnterTrack('pdm')}
                className="w-full py-2.5 px-4 rounded-xl bg-violet-600 hover:bg-violet-700 text-white font-semibold text-sm transition-colors flex items-center justify-center gap-2"
              >
                Start Product Management Path <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Standalone Test-Only Knowledge Check Center */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-4">
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-emerald-200 dark:border-emerald-500/30 p-6 shadow-sm">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300">Test-Only Knowledge Check</span>
                <span className="text-xs text-slate-500">16 Topics • Adaptive Difficulty • 5-Stage Crisis Simulation</span>
              </div>
              <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">Already Experienced? Take a Practical Assessment Directly</h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                Evaluate real-world PM &amp; PdM decision-making across scope bargaining, risk triage, stakeholder conflict, and product trade-offs.
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0 text-xs">
              <div className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-center">
                <div className="font-display text-lg font-bold text-emerald-600 dark:text-emerald-400">{assessmentHistory.length}</div>
                <div className="text-[10px] text-slate-500">Completed</div>
              </div>
              {skippedAssessments.length > 0 && (
                <div className="px-3 py-2 rounded-xl bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/30 text-center">
                  <div className="font-display text-lg font-bold text-amber-600 dark:text-amber-400">{skippedAssessments.length}</div>
                  <div className="text-[10px] text-amber-700 dark:text-amber-300">Saved for Later</div>
                </div>
              )}
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
            <div className="md:col-span-3 space-y-1.5">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">1. Choose Track</label>
              <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => { setQuizTrack('pm'); setQuizTopic('full'); }}
                  className={`py-2 rounded-lg text-xs font-bold ${quizTrack === 'pm' ? 'bg-indigo-600 text-white' : 'text-slate-600 dark:text-slate-400'}`}
                >
                  PM Quest
                </button>
                <button
                  type="button"
                  onClick={() => { setQuizTrack('pdm'); setQuizTopic('full'); }}
                  className={`py-2 rounded-lg text-xs font-bold ${quizTrack === 'pdm' ? 'bg-violet-600 text-white' : 'text-slate-600 dark:text-slate-400'}`}
                >
                  PdM Quest
                </button>
              </div>
            </div>

            <div className="md:col-span-4 space-y-1.5">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">2. Select Module / Topic</label>
              <select
                value={quizTopic}
                onChange={(e) => setQuizTopic(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-200"
              >
                <option value="full">Full {quizTrack === 'pm' ? 'PM Quest' : 'PdM Quest'} Cross-Topic Assessment</option>
                <option value="simulation">Advanced 5-Stage Interconnected Crisis Simulation</option>
                {topics.map((t) => (
                  <option key={t.id} value={t.id}>{t.name}</option>
                ))}
              </select>
            </div>

            <div className="md:col-span-3 space-y-1.5">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">3. Difficulty Mode</label>
              <select
                value={quizDiff}
                onChange={(e) => setQuizDiff(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-200"
              >
                <option value="adaptive">Adaptive (Auto-Adjusts)</option>
                <option value="beginner">Beginner (Foundational)</option>
                <option value="intermediate">Intermediate (Operational)</option>
                <option value="advanced">Advanced (Leadership + Crisis)</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <button
                type="button"
                onClick={() => onLaunchKnowledgeCheck(quizTrack, quizTopic, quizDiff)}
                className="w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs inline-flex items-center justify-center gap-1.5"
              >
                <Play className="w-3.5 h-3.5" /> Start Test
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stakeholder Arena Callout */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-4 pb-12">
        <div className="rounded-2xl bg-gradient-to-r from-rose-50 via-white to-indigo-50 dark:from-rose-950/30 dark:via-slate-900 dark:to-indigo-950/30 border border-rose-200 dark:border-rose-500/30 p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300 mb-2">
              <Mic className="w-3.5 h-3.5" /> Interview &amp; Crisis Mode
            </span>
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">Stakeholder Arena — Practice Real Pushback &amp; STAR Answers</h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
              Handle CEO scope demands, Eng tech-debt standoffs, launch-day P1 bugs, and sudden 18% metric drops—then unlock structured STAR talking points.
            </p>
          </div>
          <button
            type="button"
            onClick={onLaunchArena}
            className="px-5 py-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-semibold text-sm shrink-0 inline-flex items-center gap-2"
          >
            Enter Stakeholder Arena <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </main>
  );
}
