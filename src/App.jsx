import React, { useState, useEffect } from 'react';
import {
  PM_PROJECTS,
  PDM_PROJECTS,
  PM_LEVELS_MAP,
  PDM_LEVELS_MAP,
  KANBAN_BY_PROJECT,
  RICE_BY_PROJECT,
  inferTopicForLevel,
  getTopicMeta
} from './data/questData';
import { loadUserProfile, saveUserProfile, trackEvent } from './services/telemetry';
import Navbar from './components/Navbar';
import RegistrationModal from './components/RegistrationModal';
import OwnerAnalyticsModal from './components/OwnerAnalyticsModal';
import CertificateModal from './components/CertificateModal';
import HomeView from './components/HomeView';
import OfficeView from './components/OfficeView';
import MissionView from './components/MissionView';
import KanbanBoard from './components/KanbanBoard';
import RiceLab from './components/RiceLab';
import StakeholderArena from './components/StakeholderArena';
import AssessmentView from './components/AssessmentView';
import DashboardView from './components/DashboardView';

const STATE_KEY = 'pm_quest_react_state_v24';

function defaultTrack(type) {
  return {
    activeProjectId: type === 'pm' ? 'novamart' : 'fitpulse',
    score: 0,
    xp: 0,
    completedByProject: {},
    decisionsMade: 0
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STATE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore
  }
  return {
    pm: defaultTrack('pm'),
    pdm: defaultTrack('pdm'),
    kanbanByProject: JSON.parse(JSON.stringify(KANBAN_BY_PROJECT)),
    riceByProject: JSON.parse(JSON.stringify(RICE_BY_PROJECT)),
    riceEvalByProject: {},
    arenaCompleted: [],
    assessmentHistory: [],
    skippedAssessments: [],
    seenIdsMap: {},
    achievements: []
  };
}

export default function App() {
  const [theme, setTheme] = useState('dark');
  const [userProfile, setUserProfile] = useState(() => loadUserProfile());
  const [pendingAction, setPendingAction] = useState(null);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showOwnerModal, setShowOwnerModal] = useState(() => {
    if (typeof window === 'undefined') return false;
    return new URLSearchParams(window.location.search).get('admin') === '1';
  });

  const [data, setData] = useState(() => loadState());
  const [view, setView] = useState('home');
  const [track, setTrack] = useState('pm');
  const [activeMissionId, setActiveMissionId] = useState(null);
  const [examConfig, setExamConfig] = useState({ track: 'pm', topicId: 'full', difficulty: 'adaptive', source: 'module_completion', nonce: 0 });
  const [exitPrompt, setExitPrompt] = useState(null);
  const [certResult, setCertResult] = useState(null);
  const [toast, setToast] = useState('');

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(STATE_KEY, JSON.stringify(data));
    } catch {
      // ignore
    }
  }, [data]);

  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3200);
  };

  // Gate entry behind mandatory Name + Email registration if not yet captured
  const requireRegistration = (label, fn) => {
    if (userProfile?.name && userProfile?.email) {
      fn();
    } else {
      setPendingAction({ label, fn });
      setShowProfileModal(true);
    }
  };

  const handleRegistrationComplete = (profile) => {
    const prevEmail = userProfile?.email || '';
    const saved = saveUserProfile(profile);
    if (prevEmail && saved.email && prevEmail !== saved.email) {
      try { localStorage.removeItem(STATE_KEY); } catch {}
      setData(loadState());
    }
    setUserProfile(saved);
    setShowProfileModal(false);
    trackEvent('user_registered', {
      user_name: saved.name,
      user_email: saved.email,
      user_role: saved.role,
      details: { target: pendingAction?.label || 'profile_update' }
    });
    notify(`Welcome, ${saved.name}!`);
    if (pendingAction?.fn) {
      const fn = pendingAction.fn;
      setPendingAction(null);
      fn();
    }
  };

  const launchExam = (tk, topicId = 'full', difficulty = 'adaptive', source = 'module_completion') => {
    requireRegistration('Practical Knowledge Assessment', () => {
      setTrack(tk);
      setExamConfig((prev) => ({ track: tk, topicId, difficulty, source, nonce: prev.nonce + 1 }));
      setView('exam');
    });
  };

  const td = data[track];
  const activeProject = (track === 'pm' ? PM_PROJECTS : PDM_PROJECTS).find((p) => p.id === td.activeProjectId) || (track === 'pm' ? PM_PROJECTS[0] : PDM_PROJECTS[0]);
  const activeLevels = (track === 'pm' ? PM_LEVELS_MAP : PDM_LEVELS_MAP)[activeProject.id] || [];
  const activeMission = activeLevels.find((l) => l.id === activeMissionId);

  const openEndOfModulePrompt = (tk, topicId, reasonText, returnView) => {
    const meta = getTopicMeta(tk, topicId);
    setExitPrompt({ track: tk, topicId, moduleName: meta.name, reasonText, returnView });
  };

  const handleCopy = (txt) => {
    if (navigator.clipboard) navigator.clipboard.writeText(txt).catch(() => {});
    notify('Copied to clipboard!');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <Navbar
        view={view}
        track={track}
        theme={theme}
        userProfile={userProfile}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
        onRequestExit={() => setView('home')}
        onSwitchTrack={(tk) => { setTrack(tk); setView('office'); }}
        onNav={(v) => setView(v)}
        onStartExam={launchExam}
        onEditProfile={() => { setPendingAction(null); setShowProfileModal(true); }}
      />

      {view === 'home' && (
        <HomeView
          assessmentHistory={data.assessmentHistory}
          skippedAssessments={data.skippedAssessments}
          onEnterTrack={(tk) => requireRegistration(tk === 'pm' ? 'PM Quest' : 'PdM Quest', () => { setTrack(tk); setView('office'); })}
          onLaunchKnowledgeCheck={(tk, top, diff) => launchExam(tk, top, diff, 'test_only')}
          onLaunchArena={() => requireRegistration('Stakeholder Arena', () => { setTrack('pm'); setView('arena'); })}
        />
      )}

      {view === 'office' && (
        <OfficeView
          track={track}
          trackData={td}
          onSelectProject={(pid) => setData((d) => ({ ...d, [track]: { ...d[track], activeProjectId: pid } }))}
          onStartMission={(id) => { setActiveMissionId(id); setView('mission'); }}
        />
      )}

      {view === 'mission' && (
        <MissionView
          level={activeMission}
          onBack={() => setView('office')}
          onDecision={(ch) => setData((d) => ({
            ...d,
            [track]: { ...d[track], score: d[track].score + ch.pts, xp: d[track].xp + ch.xp, decisionsMade: d[track].decisionsMade + 1 }
          }))}
          onComplete={(lv) => {
            const pid = td.activeProjectId;
            const topicId = inferTopicForLevel(track, lv);
            setData((d) => {
              const prevDone = d[track].completedByProject[pid] || [];
              const nextDone = prevDone.includes(lv.id) ? prevDone : [...prevDone, lv.id];
              return { ...d, [track]: { ...d[track], completedByProject: { ...d[track].completedByProject, [pid]: nextDone } } };
            });
            trackEvent('module_completed', { track, module_name: `L${lv.id}: ${lv.title}`, details: { project: activeProject.name, topicId } });
            setView('office');
            openEndOfModulePrompt(track, topicId, `Module completed: L${lv.id}: ${lv.title} (${activeProject.name}).`, 'office');
          }}
        />
      )}

      {view === 'board' && (
        <KanbanBoard
          projectName={activeProject.name}
          cards={data.kanbanByProject[activeProject.id] || []}
          onMoveCard={(cardId, col) => setData((d) => ({
            ...d,
            kanbanByProject: {
              ...d.kanbanByProject,
              [activeProject.id]: (d.kanbanByProject[activeProject.id] || []).map((c) => (c.id === cardId ? { ...c, col } : c))
            }
          }))}
        />
      )}

      {view === 'lab' && (
        <RiceLab
          projectName={activeProject.name}
          items={data.riceByProject[activeProject.id] || []}
          evaluation={data.riceEvalByProject[activeProject.id]}
          onUpdateItem={(id, key, val) => setData((d) => ({
            ...d,
            riceByProject: {
              ...d.riceByProject,
              [activeProject.id]: (d.riceByProject[activeProject.id] || []).map((f) => (f.id === id ? { ...f, [key]: val } : f))
            }
          }))}
          onLockRoadmap={(ranked) => {
            const hits = ranked.slice(0, 3).filter((f) => f.strategic).length;
            const evalObj = hits >= 2
              ? { strong: true, headline: `Strong Q1 Roadmap! (${hits}/3 strategic bets in Top 3)`, detail: `Top 3: ${ranked.slice(0, 3).map((r) => r.name).join(', ')}` }
              : { strong: false, headline: `High-Risk Q1 Roadmap (${hits}/3 strategic bets in Top 3)`, detail: 'Re-check Reach and Effort trade-offs.' };
            setData((d) => ({ ...d, riceEvalByProject: { ...d.riceEvalByProject, [activeProject.id]: evalObj } }));
            trackEvent('module_completed', { track: 'pdm', module_name: `RICE Lab: ${activeProject.name}`, score: hits * 33 });
            openEndOfModulePrompt('pdm', 'pdm_prioritization', `You locked your RICE prioritization for ${activeProject.name}.`, 'lab');
          }}
        />
      )}

      {view === 'arena' && (
        <StakeholderArena
          completedIds={data.arenaCompleted}
          onCompleteScenario={(sc, ch) => {
            setData((d) => ({ ...d, arenaCompleted: d.arenaCompleted.includes(sc.id) ? d.arenaCompleted : [...d.arenaCompleted, sc.id] }));
            trackEvent('arena_completed', { track, module_name: sc.title, score: ch.score });
            openEndOfModulePrompt(track, track === 'pm' ? 'pm_stakeholder' : 'pdm_strategy', `Completed Stakeholder Arena: ${sc.title}.`, 'arena');
          }}
          onCopyText={handleCopy}
          onOpenCertificate={(res) => setCertResult(res)}
        />
      )}

      {view === 'exam' && (
        <AssessmentView
          key={examConfig.nonce}
          track={examConfig.track}
          topicId={examConfig.topicId}
          difficultyPref={examConfig.difficulty}
          assessmentSource={examConfig.source}
          assessmentHistory={data.assessmentHistory}
          seenIdsMap={data.seenIdsMap}
          onSubmitResult={(res, seenIds) => {
            const seenKey = `${res.track}:${res.topicId}`;
            setData((d) => ({
              ...d,
              assessmentHistory: [...d.assessmentHistory, res],
              skippedAssessments: d.skippedAssessments.filter((s) => !(s.track === res.track && s.topicId === res.topicId)),
              seenIdsMap: { ...d.seenIdsMap, [seenKey]: [...new Set([...(d.seenIdsMap[seenKey] || []), ...seenIds])] },
              achievements: res.score >= 70 && !d.achievements.includes('exit_certified') ? [...d.achievements, 'exit_certified'] : d.achievements
            }));
            trackEvent('assessment_completed', {
              track: res.track,
              module_name: res.moduleName,
              difficulty: res.difficulty,
              score: res.score,
              details: { tier: res.tier, competencies: res.competencies }
            });
            notify(`Assessment Graded: ${res.score}/100`);
          }}
          onExitHome={() => setView('home')}
          onGoDashboard={() => setView('dashboard')}
          onRetake={() => launchExam(examConfig.track, examConfig.topicId, examConfig.difficulty, examConfig.source)}
          onCopyText={handleCopy}
          onOpenCertificate={(res) => setCertResult(res)}
        />
      )}

      {view === 'dashboard' && (
        <DashboardView
          track={track}
          trackData={td}
          userProfile={userProfile}
          assessmentHistory={data.assessmentHistory}
          skippedAssessments={data.skippedAssessments}
          achievements={data.achievements}
          onLaunchExam={launchExam}
        />
      )}

      {/* Optional End-of-Module Assessment Modal */}
      {exitPrompt && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 space-y-4 shadow-2xl">
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">Optional End-of-Module Assessment</h2>
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
              You've completed this module! Would you like to test your practical decision-making skills before leaving?
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-300">{exitPrompt.reasonText}</p>
            <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/30 text-xs text-emerald-800 dark:text-emerald-200">
              <strong>Adapted to:</strong> {exitPrompt.moduleName} • Skipping will not block completion or penalize your progress.
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  setData((d) => ({
                    ...d,
                    skippedAssessments: d.skippedAssessments.some((s) => s.track === exitPrompt.track && s.topicId === exitPrompt.topicId)
                      ? d.skippedAssessments
                      : [...d.skippedAssessments, { track: exitPrompt.track, topicId: exitPrompt.topicId, moduleName: exitPrompt.moduleName, skippedAt: new Date().toLocaleDateString() }]
                  }));
                  trackEvent('assessment_skipped', { track: exitPrompt.track, module_name: exitPrompt.moduleName });
                  setExitPrompt(null);
                  notify('Assessment saved on your Dashboard for later.');
                }}
                className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-semibold"
              >
                Skip Assessment
              </button>
              <button
                type="button"
                onClick={() => {
                  const p = exitPrompt;
                  setExitPrompt(null);
                  launchExam(p.track, p.topicId, 'adaptive');
                }}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold"
              >
                Take Assessment
              </button>
            </div>
          </div>
        </div>
      )}

      {showProfileModal && (
        <RegistrationModal
          initialProfile={userProfile}
          targetLabel={pendingAction?.label}
          onComplete={handleRegistrationComplete}
          onCancel={() => { setShowProfileModal(false); setPendingAction(null); }}
        />
      )}

      {showOwnerModal && <OwnerAnalyticsModal onClose={() => setShowOwnerModal(false)} />}
      {certResult && <CertificateModal result={certResult} userProfile={userProfile} onClose={() => setCertResult(null)} onIssued={() => notify('Certificate generated!')} />}

      {toast && (
        <div className="fixed bottom-4 right-4 z-50 px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-semibold shadow-lg">
          {toast}
        </div>
      )}

      <footer className="border-t border-slate-200 dark:border-slate-800 py-4 px-4 sm:px-6 text-xs text-slate-500">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <span>PM Quest &amp; PdM Quest v2.7 — React + Vite + Tailwind Edition</span>
          <button type="button" onClick={() => setShowOwnerModal(true)} className="hover:text-indigo-500 underline">
            Owner Analytics &amp; CSV Export
          </button>
        </div>
      </footer>
    </div>
  );
}
