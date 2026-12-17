import React, { useState, useMemo } from 'react';
import { Copy, Award } from 'lucide-react';
import {
  ASSESSMENT_TOPICS,
  COMPETENCY_META,
  TOPIC_ASSESSMENT_BANK,
  PM_EXIT_EXAM,
  PDM_EXIT_EXAM,
  ADVANCED_SIMULATIONS,
  getTopicMeta
} from '../data/questData';

const clamp = (n, min, max) => Math.max(min, Math.min(max, n));

function normalizeLegacy(item, trackKey, idx) {
  const comps = ['practical', 'decision', 'risk', 'stakeholder', 'strategic'];
  const fmts = ['Situational Judgment', 'Decision-Making Scenario', 'Trade-Off Analysis', 'Stakeholder Communication', 'Risk-Based Decision', 'Scenario-Based Multiple Choice', 'Consequence-Based Question'];
  const diffs = ['beginner', 'intermediate', 'advanced'];
  const list = ASSESSMENT_TOPICS[trackKey] || [];
  const t = list[idx % list.length];
  return {
    id: item.id,
    track: trackKey,
    topicId: t ? t.id : 'full',
    difficulty: diffs[idx % 3],
    format: fmts[idx % fmts.length],
    competency: comps[idx % comps.length],
    scenario: item.scenario,
    moduleLink: `${item.domain} — ${trackKey === 'pm' ? 'PM Quest' : 'PdM Quest'} Core Practice`,
    options: item.options.map((o, oi) => ({
      id: o.id,
      text: o.text,
      pts: o.correct ? 100 : (oi === 1 ? 60 : (oi === 2 ? 30 : 10)),
      tier: o.correct ? 'Optimal' : (oi === 1 ? 'Defensible Alternative' : (oi === 2 ? 'Suboptimal' : 'High Risk')),
      why: o.correct ? item.rationale : 'Misses a core trade-off, risk control, or stakeholder alignment step.',
      consequence: o.correct ? 'Protects project/product value and stakeholder trust.' : 'Increases rework, schedule slip, or escalation risk.',
      betterApproach: o.correct ? '' : item.rationale
    }))
  };
}

export default function AssessmentView({
  track,
  topicId,
  difficultyPref,
  assessmentSource,
  assessmentHistory,
  seenIdsMap,
  onSubmitResult,
  onExitHome,
  onGoDashboard,
  onRetake,
  onCopyText,
  onOpenCertificate
}) {
  const isSim = topicId === 'simulation' || (topicId === 'full' && difficultyPref === 'advanced');
  const simMeta = ADVANCED_SIMULATIONS[track];
  const topicMeta = getTopicMeta(track, topicId);

  const questions = useMemo(() => {
    if (isSim) return simMeta.stages;
    const seen = new Set(seenIdsMap[`${track}:${topicId}`] || []);
    const topicPool = TOPIC_ASSESSMENT_BANK.filter((q) => q.track === track);
    const legacyPool = (track === 'pm' ? PM_EXIT_EXAM : PDM_EXIT_EXAM).map((it, i) => normalizeLegacy(it, track, i));
    if (topicId && topicId !== 'full') {
      const direct = topicPool.filter((q) => q.topicId === topicId);
      const others = [...topicPool.filter((q) => q.topicId !== topicId), ...legacyPool];
      const unseen = others.filter((q) => !seen.has(q.id));
      return [...direct, ...(unseen.length >= 2 ? unseen : others).slice(0, 2)];
    }
    const combined = [...topicPool, ...legacyPool];
    const unseen = combined.filter((q) => !seen.has(q.id));
    return (unseen.length >= 8 ? unseen : combined).slice(0, 8);
  }, [isSim, simMeta, track, topicId, seenIdsMap]);

  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [currDiff, setCurrDiff] = useState(difficultyPref === 'adaptive' ? 'intermediate' : difficultyPref);
  const [simKpis, setSimKpis] = useState(simMeta.initialKpis);
  const [simContext, setSimContext] = useState('');
  const [result, setResult] = useState(null);

  const q = questions[idx] || questions[0];
  const qKey = isSim ? `sim_${idx}` : q.id;
  const chosen = answers[qKey] || null;
  const answeredCount = Object.keys(answers).length;
  const isLast = idx === questions.length - 1;
  const title = isSim ? simMeta.title : `${track === 'pm' ? 'PM Quest' : 'PdM Quest'} — ${topicMeta.name} Assessment`;

  const handleSelect = (opt) => {
    setAnswers((prev) => ({ ...prev, [qKey]: opt.id }));
    if (!isSim && difficultyPref === 'adaptive') {
      if (opt.pts >= 80 && currDiff === 'beginner') setCurrDiff('intermediate');
      else if (opt.pts >= 80 && currDiff === 'intermediate') setCurrDiff('advanced');
      else if (opt.pts < 45 && currDiff === 'advanced') setCurrDiff('intermediate');
      else if (opt.pts < 45 && currDiff === 'intermediate') setCurrDiff('beginner');
    }
  };

  const handleNext = () => {
    if (isSim) {
      const opt = q.options.find((o) => o.id === chosen);
      if (!opt) return;
      if (opt.impact) {
        setSimKpis((prev) => {
          const next = { ...prev };
          Object.entries(opt.impact).forEach(([k, d]) => {
            next[k] = clamp((next[k] ?? 70) + d, 0, 100);
          });
          return next;
        });
      }
      setSimContext(opt.nextContext || '');
    }
    setIdx((i) => Math.min(questions.length - 1, i + 1));
  };

  const handleSubmit = () => {
    const compBuckets = { practical: [], decision: [], risk: [], stakeholder: [], strategic: [] };
    let totalPts = 0;
    questions.forEach((item, i) => {
      const key = isSim ? `sim_${i}` : item.id;
      const opt = item.options.find((o) => o.id === answers[key]) || { pts: 0 };
      totalPts += opt.pts || 0;
      const c = item.competency || 'practical';
      if (compBuckets[c]) compBuckets[c].push(opt.pts || 0);
    });
    const overall = questions.length ? Math.round(totalPts / questions.length) : 0;
    const competencies = {};
    COMPETENCY_META.forEach((m) => {
      const arr = compBuckets[m.key];
      competencies[m.key] = arr.length ? Math.round(arr.reduce((a, b) => a + b, 0) / arr.length) : overall;
    });
    const strengths = COMPETENCY_META.filter((m) => competencies[m.key] >= 75).map((m) => m.label);
    const weaknesses = COMPETENCY_META.filter((m) => competencies[m.key] < 70).map((m) => m.label);
    if (!strengths.length) {
      const best = [...COMPETENCY_META].sort((a, b) => competencies[b.key] - competencies[a.key])[0];
      strengths.push(best.label);
    }
    const prevSame = assessmentHistory.filter((h) => h.track === track && h.topicId === (isSim ? 'simulation' : topicId));
    const deltaFromPrev = prevSame.length ? overall - prevSame[prevSame.length - 1].score : null;
    const tier = overall >= 85 ? 'Certified with Distinction' : overall >= 70 ? 'Certified Practitioner' : overall >= 50 ? 'Developing Practitioner' : 'Needs Practice';

    const resObj = {
      id: `asmt_${Date.now()}`,
      track,
      topicId: isSim ? 'simulation' : topicId,
      moduleName: isSim ? simMeta.title : topicMeta.name,
      date: new Date().toLocaleDateString(),
      difficulty: difficultyPref === 'adaptive' ? `Adaptive (${currDiff})` : difficultyPref,
      score: overall,
      tier,
      competencies,
      strengths,
      weaknesses,
      isSimulation: isSim,
      source: assessmentSource || 'module_completion',
      deltaFromPrev
    };
    setResult(resObj);
    onSubmitResult(resObj, questions.map((item) => item.id).filter(Boolean));
  };

  if (result) {
    return (
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-6 space-y-6">
        <section className="rounded-2xl p-6 border bg-emerald-50/80 dark:bg-emerald-500/10 border-emerald-300 dark:border-emerald-500/40 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase bg-emerald-600 text-white">{result.tier}</span>
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">Difficulty: {result.difficulty}</span>
              {result.deltaFromPrev !== null && (
                <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-white dark:bg-slate-900 text-emerald-700 dark:text-emerald-300">
                  {result.deltaFromPrev >= 0 ? `+${result.deltaFromPrev}` : result.deltaFromPrev} pts vs previous
                </span>
              )}
            </div>
            <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white mt-2">{title}</h1>
            <p className="text-sm text-slate-700 dark:text-slate-300 mt-1">Overall Score: <strong>{result.score} / 100</strong></p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onOpenCertificate(result)}
              className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-bold inline-flex items-center gap-1.5"
            >
              <Award className="w-3.5 h-3.5" /> Get Certificate
            </button>
            <button
              type="button"
              onClick={() => onCopyText(`PM Quest v2.4 — ${result.moduleName} | Score: ${result.score}/100 (${result.tier})`)}
              className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-semibold inline-flex items-center gap-1.5"
            >
              <Copy className="w-3.5 h-3.5" /> Copy Summary
            </button>
            <button type="button" onClick={onRetake} className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-semibold">Retake</button>
            <button type="button" onClick={onGoDashboard} className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold">Dashboard</button>
            <button type="button" onClick={onExitHome} className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-bold">Home</button>
          </div>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="lg:col-span-2 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-3">
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">Competency Scorecard (0–100)</h2>
            {COMPETENCY_META.map((m) => (
              <div key={m.key}>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span>{m.label}</span>
                  <span>{result.competencies[m.key]}/100</span>
                </div>
                <div className="h-2.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div className={`h-full ${m.color} rounded-full`} style={{ width: `${result.competencies[m.key]}%` }} />
                </div>
              </div>
            ))}
          </div>
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-4">
            <div>
              <h3 className="text-xs font-bold uppercase text-emerald-600 mb-1.5">Areas of Strength</h3>
              <div className="flex flex-wrap gap-1.5">
                {result.strengths.map((s) => <span key={s} className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">{s}</span>)}
              </div>
            </div>
            <div>
              <h3 className="text-xs font-bold uppercase text-amber-600 mb-1.5">Areas Requiring Improvement</h3>
              {result.weaknesses.length ? (
                <div className="flex flex-wrap gap-1.5">
                  {result.weaknesses.map((w) => <span key={w} className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-amber-50 dark:bg-amber-500/15 text-amber-700 dark:text-amber-300">{w}</span>)}
                </div>
              ) : (
                <p className="text-xs text-slate-500">All 5 competencies scored 70+!</p>
              )}
            </div>
          </div>
        </section>

        <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-4">
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">Decision-by-Decision Review &amp; Consequences</h2>
          {questions.map((item, i) => {
            const key = isSim ? `sim_${i}` : item.id;
            const picked = item.options.find((o) => o.id === answers[key]) || item.options[0];
            const best = [...item.options].sort((a, b) => b.pts - a.pts)[0];
            return (
              <div key={key} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 space-y-2 text-xs">
                <div className="flex justify-between font-bold">
                  <span className="text-indigo-600 dark:text-indigo-400">{isSim ? item.label : `Q${i + 1} • ${item.format}`}</span>
                  <span>{picked.tier} ({picked.pts}/100)</span>
                </div>
                <p className="text-sm font-medium text-slate-900 dark:text-white">{isSim ? item.baseScenario : item.scenario}</p>
                <p><strong>Your Choice ({picked.id}):</strong> {picked.text}</p>
                <p><strong>Why:</strong> {picked.why}</p>
                <p><strong>Consequence:</strong> {picked.consequence}</p>
                {picked.pts < 90 && (
                  <p className="text-emerald-700 dark:text-emerald-300"><strong>Better Approach ({best.id}):</strong> {picked.betterApproach || best.text}</p>
                )}
                <p className="text-slate-500"><strong>Module Connection:</strong> {isSim ? simMeta.moduleLink : item.moduleLink}</p>
              </div>
            );
          })}
        </section>
      </main>
    );
  }

  return (
    <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300">
              {isSim ? '5-Stage Interconnected Simulation' : 'Practical Assessment'}
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300">
              {difficultyPref === 'adaptive' && !isSim ? `Adaptive • ${currDiff}` : currDiff}
            </span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1.5">{title}</h1>
        </div>
        <button type="button" onClick={onExitHome} className="px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-semibold">Exit</button>
      </div>

      {isSim && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {[
            { k: 'delivery', label: 'Delivery Health' },
            { k: 'trust', label: 'Stakeholder Trust' },
            { k: 'morale', label: 'Team Stability' },
            { k: 'value', label: 'Business Value' }
          ].map((m) => (
            <div key={m.k} className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-3">
              <div className="text-[11px] text-slate-500">{m.label}</div>
              <div className="font-display text-xl font-bold text-indigo-600 dark:text-indigo-400">{simKpis[m.k]}%</div>
            </div>
          ))}
        </div>
      )}

      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 space-y-5">
        <div className="flex justify-between text-xs font-semibold text-slate-500">
          <span>{isSim ? q.label : `Question ${idx + 1} of ${questions.length} • ${q.format}`}</span>
          <span>{answeredCount}/{questions.length} Answered</span>
        </div>

        {isSim && simContext && idx > 0 && (
          <div className="p-3.5 rounded-xl bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-200 dark:border-indigo-500/30 text-xs text-indigo-900 dark:text-indigo-200">
            <strong className="uppercase text-[10px] block mb-0.5">Consequence of Previous Decision:</strong>
            {simContext}
          </div>
        )}

        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
          <p className="text-base font-medium text-slate-900 dark:text-white leading-relaxed">{isSim ? q.baseScenario : q.scenario}</p>
          {isSim && q.question && <p className="text-sm font-bold text-emerald-700 dark:text-emerald-300">{q.question}</p>}
        </div>

        <div className="space-y-2.5">
          {q.options.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => handleSelect(opt)}
              className={`w-full text-left p-4 rounded-xl border transition-all flex items-start gap-3 ${
                chosen === opt.id
                  ? 'bg-emerald-50 dark:bg-emerald-500/15 border-emerald-500 ring-2 ring-emerald-500/25'
                  : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 hover:border-indigo-400'
              }`}
            >
              <span className={`w-7 h-7 rounded-lg font-bold text-xs flex items-center justify-center shrink-0 ${chosen === opt.id ? 'bg-emerald-600 text-white' : 'bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700'}`}>
                {opt.id}
              </span>
              <span className="text-sm text-slate-800 dark:text-slate-200">{opt.text}</span>
            </button>
          ))}
        </div>

        <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex justify-between">
          <button
            type="button"
            disabled={idx === 0 || isSim}
            onClick={() => setIdx((i) => Math.max(0, i - 1))}
            className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-semibold disabled:opacity-40"
          >
            &larr; Previous
          </button>
          {!isLast ? (
            <button
              type="button"
              disabled={isSim && !chosen}
              onClick={handleNext}
              className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 text-white text-xs font-semibold"
            >
              {isSim ? 'Commit Decision & Advance' : 'Next Question'} &rarr;
            </button>
          ) : (
            <button
              type="button"
              disabled={answeredCount < questions.length}
              onClick={handleSubmit}
              className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 text-white text-xs font-bold"
            >
              Submit &amp; View Diagnostic Report
            </button>
          )}
        </div>
      </div>
    </main>
  );
}
