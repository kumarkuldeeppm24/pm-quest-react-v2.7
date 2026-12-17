import React from 'react';
import { Flame, GraduationCap } from 'lucide-react';
import { ASSESSMENT_TOPICS, COMPETENCY_META, ACHIEVEMENTS } from '../data/questData';

export default function DashboardView({
  track,
  trackData,
  userProfile,
  assessmentHistory,
  skippedAssessments,
  achievements,
  onLaunchExam
}) {
  const isPM = track === 'pm';
  const trackHist = assessmentHistory.filter((h) => h.track === track);
  const trackSkipped = skippedAssessments.filter((s) => s.track === track);
  const topics = ASSESSMENT_TOPICS[track] || [];
  const avgScore = trackHist.length ? Math.round(trackHist.reduce((s, h) => s + h.score, 0) / trackHist.length) : null;
  const improvement = trackHist.length >= 2 ? trackHist[trackHist.length - 1].score - trackHist[0].score : null;

  const compAvg = {};
  COMPETENCY_META.forEach((m) => {
    const vals = trackHist.map((h) => h.competencies?.[m.key]).filter((v) => typeof v === 'number');
    compAvg[m.key] = vals.length ? Math.round(vals.reduce((a, b) => a + b, 0) / vals.length) : null;
  });
  const scoredComps = COMPETENCY_META.filter((m) => compAvg[m.key] !== null).sort((a, b) => compAvg[b.key] - compAvg[a.key]);
  const strongest = scoredComps.slice(0, 2);
  const needsWork = [...scoredComps].reverse().filter((m) => compAvg[m.key] < 75).slice(0, 2);

  return (
    <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 space-y-6">
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">{userProfile?.name || 'Learner'}</h1>
          <p className="text-xs text-slate-500">{userProfile?.email} • {userProfile?.role} • {trackData.xp} XP • Score {trackData.score}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onLaunchExam(track, 'simulation', 'advanced')}
            className="px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold inline-flex items-center gap-1.5"
          >
            <Flame className="w-3.5 h-3.5" /> Advanced 5-Stage Simulation
          </button>
          <button
            type="button"
            onClick={() => onLaunchExam(track, 'full', 'adaptive')}
            className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold inline-flex items-center gap-1.5"
          >
            <GraduationCap className="w-3.5 h-3.5" /> Full Track Check
          </button>
        </div>
      </section>

      {/* Assessment Performance Overview */}
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-emerald-200 dark:border-emerald-500/30 p-5 space-y-5">
        <div>
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">Assessment Performance Overview ({isPM ? 'PM Quest' : 'PdM Quest'})</h2>
          <p className="text-xs text-slate-500">Topic-wise scores, competency strengths, skipped modules saved for later, and attempt improvement.</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
            <div className="text-[11px] font-semibold text-slate-500">Assessments Completed</div>
            <div className="font-display text-2xl font-bold mt-0.5">{trackHist.length}</div>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
            <div className="text-[11px] font-semibold text-slate-500">Average Score</div>
            <div className="font-display text-2xl font-bold text-emerald-600 dark:text-emerald-400 mt-0.5">{avgScore !== null ? `${avgScore}/100` : '—'}</div>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
            <div className="text-[11px] font-semibold text-slate-500">Improvement Over Time</div>
            <div className="font-display text-2xl font-bold mt-0.5">{improvement !== null ? `${improvement >= 0 ? '+' : ''}${improvement} pts` : 'Take 2+ to track'}</div>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
            <div className="text-[11px] font-semibold text-slate-500">Skipped (Available Later)</div>
            <div className="font-display text-2xl font-bold text-amber-600 dark:text-amber-400 mt-0.5">{trackSkipped.length}</div>
          </div>
        </div>

        {scoredComps.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div className="p-3.5 rounded-xl bg-emerald-50/60 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/30">
              <div className="text-[11px] font-bold uppercase text-emerald-700 dark:text-emerald-300 mb-1.5">Strongest Competencies</div>
              <div className="flex flex-wrap gap-1.5">
                {strongest.map((m) => <span key={m.key} className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 font-semibold">{m.label}: {compAvg[m.key]}%</span>)}
              </div>
            </div>
            <div className="p-3.5 rounded-xl bg-amber-50/60 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/30">
              <div className="text-[11px] font-bold uppercase text-amber-700 dark:text-amber-300 mb-1.5">Skills Requiring Improvement</div>
              <div className="flex flex-wrap gap-1.5">
                {needsWork.length
                  ? needsWork.map((m) => <span key={m.key} className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 font-semibold">{m.label}: {compAvg[m.key]}%</span>)
                  : <span>All assessed competencies are at 75%+!</span>}
              </div>
            </div>
          </div>
        )}

        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">Topic-Wise Performance ({topics.length} Modules)</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {topics.map((t) => {
              const attempts = trackHist.filter((h) => h.topicId === t.id);
              const best = attempts.length ? Math.max(...attempts.map((a) => a.score)) : null;
              const wasSkipped = trackSkipped.some((s) => s.topicId === t.id);
              return (
                <div key={t.id} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex flex-col justify-between gap-2">
                  <div>
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-xs font-bold">{t.name}</span>
                      {best !== null
                        ? <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300">{best}%</span>
                        : wasSkipped
                          ? <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300">Skipped</span>
                          : <span className="text-[10px] text-slate-400">Ready</span>}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onLaunchExam(track, t.id, 'adaptive')}
                    className="w-full py-1.5 rounded-lg text-[11px] font-semibold bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 hover:border-emerald-500"
                  >
                    {attempts.length ? 'Retake & Compare' : 'Take Assessment'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5">
        <h2 className="font-display text-xl font-bold mb-3">Achievements ({achievements.length}/{ACHIEVEMENTS.length})</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          {ACHIEVEMENTS.map((a) => {
            const ok = achievements.includes(a.id);
            return (
              <div key={a.id} className={`p-3 rounded-xl border ${ok ? 'bg-indigo-50/70 dark:bg-indigo-500/15 border-indigo-300 dark:border-indigo-500/40' : 'opacity-50 border-slate-200 dark:border-slate-800'}`}>
                <div className="font-bold">{a.title}</div>
                <div className="text-[11px] text-slate-500 mt-0.5">{a.desc}</div>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
