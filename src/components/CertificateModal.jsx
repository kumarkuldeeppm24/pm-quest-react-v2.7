import React, { useState } from 'react';
import { Award, Download, Printer, X } from 'lucide-react';
import { trackEvent } from '../services/telemetry';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function makeCertId(track, source) {
  const base = track === 'pm' ? 'PMQ' : 'PDMQ';
  const prefix = source === 'test_only' ? `${base}A` : base;
  return `${prefix}-${new Date().getFullYear()}-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
}

function getCertMeta(res) {
  const isTestOnly = res?.source === 'test_only';
  const passed = (res?.score ?? 0) >= 70;
  if (isTestOnly) {
    return {
      isTestOnly: true,
      heading: passed ? 'CERTIFICATE OF SKILL ASSESSMENT' : 'STATEMENT OF ASSESSMENT PARTICIPATION',
      badge: 'DIRECT KNOWLEDGE CHECK  •  TEST-ONLY TRACK',
      actionLine: 'has completed the practical decision-making skill assessment in',
      standingPill: passed ? 'Verified Practical Competency  •  Scenario-Based Evaluation' : 'Completed Scenario-Based Knowledge Check',
      accent: '#14b8a6',
      accentSoft: 'rgba(20, 184, 166, 0.35)',
      pillBg: '#0d9488'
    };
  }
  return {
    isTestOnly: false,
    heading: passed ? 'CERTIFICATE OF PRACTICAL MASTERY' : 'CERTIFICATE OF COURSE COMPLETION',
    badge: 'HANDS-ON SIMULATION + ASSESSMENT TRACK',
    actionLine: 'has completed hands-on industry simulations and practical assessment in',
    standingPill: passed ? 'Practical Mastery Verified  •  End-to-End Simulation & Assessment' : 'Hands-On Simulation Track Completed',
    accent: '#f59e0b',
    accentSoft: 'rgba(245, 158, 11, 0.35)',
    pillBg: res?.track === 'pm' ? '#4f46e5' : '#7c3aed'
  };
}

function drawCertificateCanvas(d) {
  const canvas = document.createElement('canvas');
  canvas.width = 1600;
  canvas.height = 1130;
  const ctx = canvas.getContext('2d');
  const cmeta = getCertMeta(d);

  // Executive Deep Navy Gradient
  const bg = ctx.createLinearGradient(0, 0, 1600, 1130);
  bg.addColorStop(0, '#0f172a');
  bg.addColorStop(0.55, '#1e1b4b');
  bg.addColorStop(1, '#0f172a');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1600, 1130);

  // Outer & Inner Accent Frames
  ctx.strokeStyle = cmeta.accent;
  ctx.lineWidth = 6;
  ctx.strokeRect(42, 42, 1516, 1046);
  ctx.strokeStyle = cmeta.accentSoft;
  ctx.lineWidth = 2;
  ctx.strokeRect(60, 60, 1480, 1010);

  // Top Track Badge Pill
  ctx.fillStyle = cmeta.pillBg;
  ctx.fillRect(460, 96, 680, 46);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 18px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(cmeta.badge, 800, 126);

  // Certificate Heading
  ctx.fillStyle = cmeta.accent;
  ctx.font = 'bold 50px Rajdhani, Inter, sans-serif';
  ctx.fillText(cmeta.heading, 800, 225);

  ctx.fillStyle = '#cbd5e1';
  ctx.font = '500 23px Inter, sans-serif';
  ctx.fillText('THIS CERTIFIES THAT', 800, 286);

  // Recipient Name
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 64px Rajdhani, Inter, sans-serif';
  ctx.fillText(d.fullName, 800, 368);

  if (d.roleOrOrg) {
    ctx.fillStyle = '#94a3b8';
    ctx.font = '500 22px Inter, sans-serif';
    ctx.fillText(d.roleOrOrg, 800, 412);
  }

  // Divider
  ctx.strokeStyle = cmeta.accentSoft;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(420, 446);
  ctx.lineTo(1180, 446);
  ctx.stroke();

  // Module / Track Completion Statement
  ctx.fillStyle = '#e2e8f0';
  ctx.font = '500 24px Inter, sans-serif';
  ctx.fillText(cmeta.actionLine, 800, 498);

  ctx.fillStyle = '#a5b4fc';
  ctx.font = 'bold 34px Rajdhani, Inter, sans-serif';
  ctx.fillText(`${d.trackLabel}  —  ${d.moduleName}`, 800, 550);

  // Clean Verified Standing Pill (NO numeric scores)
  ctx.fillStyle = 'rgba(16, 185, 129, 0.14)';
  ctx.fillRect(320, 590, 960, 56);
  ctx.strokeStyle = '#10b981';
  ctx.lineWidth = 2;
  ctx.strokeRect(320, 590, 960, 56);
  ctx.fillStyle = '#6ee7b7';
  ctx.font = 'bold 21px Inter, sans-serif';
  ctx.fillText(cmeta.standingPill, 800, 625);

  // Competencies Evaluated Strip (NO numeric percentages)
  ctx.fillStyle = '#94a3b8';
  ctx.font = '600 17px Inter, sans-serif';
  ctx.fillText('CORE COMPETENCIES EVALUATED', 800, 695);

  const competencies = ['Practical Knowledge', 'Decision-Making', 'Risk Management', 'Stakeholder Mgmt', 'Strategic Thinking'];
  competencies.forEach((lbl, idx) => {
    const x = 150 + idx * 265;
    ctx.fillStyle = 'rgba(30, 41, 59, 0.85)';
    ctx.fillRect(x, 718, 240, 54);
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.28)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(x, 718, 240, 54);
    ctx.fillStyle = '#e2e8f0';
    ctx.font = '600 17px Inter, sans-serif';
    ctx.fillText(lbl, x + 120, 751);
  });

  // Footer Metadata & Verification
  ctx.textAlign = 'left';
  ctx.fillStyle = '#94a3b8';
  ctx.font = '600 18px Inter, sans-serif';
  ctx.fillText(`Issue Date: ${d.date}`, 120, 938);
  ctx.fillStyle = '#e2e8f0';
  ctx.font = 'bold 18px Inter, sans-serif';
  ctx.fillText(`Certificate ID: ${d.certId}`, 120, 970);
  ctx.fillStyle = '#94a3b8';
  ctx.font = '500 18px Inter, sans-serif';
  ctx.fillText(`Verified Recipient: ${d.email}`, 120, 1002);

  ctx.textAlign = 'right';
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 24px Rajdhani, Inter, sans-serif';
  ctx.fillText('PM Quest & PdM Quest', 1480, 938);
  ctx.fillStyle = '#94a3b8';
  ctx.font = '500 18px Inter, sans-serif';
  ctx.fillText('Practical Management Simulator', 1480, 970);
  ctx.fillStyle = '#818cf8';
  ctx.fillText('https://pmpdmquest.netlify.app', 1480, 1002);

  return canvas;
}

export default function CertificateModal({ result, userProfile, onClose, onIssued }) {
  const [fullName, setFullName] = useState(userProfile?.name || '');
  const [email, setEmail] = useState(userProfile?.email || '');
  const [roleOrOrg, setRoleOrOrg] = useState(userProfile?.role || '');
  const [certId] = useState(() => result?.certId || makeCertId(result?.track || 'pm', result?.source));
  const [error, setError] = useState('');

  if (!result) return null;
  const cmeta = getCertMeta(result);
  const trackLabel = result.track === 'pm' ? 'PM Quest (Agile Delivery)' : 'PdM Quest (Product Strategy)';

  const validateAndBuild = () => {
    const nm = fullName.trim();
    const em = email.trim().toLowerCase();
    if (nm.length < 2 || !EMAIL_RE.test(em)) {
      setError('Please enter a valid Full Name and Email Address to issue your certificate.');
      return null;
    }
    setError('');
    const payload = {
      fullName: nm,
      email: em,
      roleOrOrg: roleOrOrg.trim(),
      track: result.track,
      trackLabel,
      moduleName: result.moduleName || 'Full Track Assessment',
      score: result.score,
      source: result.source || 'module_completion',
      date: result.date || new Date().toLocaleDateString(),
      certId
    };
    trackEvent('certificate_generated', {
      user_name: nm,
      user_email: em,
      user_role: roleOrOrg.trim(),
      track: result.track,
      module_name: payload.moduleName,
      details: { certId, type: cmeta.heading }
    });
    if (onIssued) onIssued(payload);
    return payload;
  };

  const handleDownloadPng = () => {
    const d = validateAndBuild();
    if (!d) return;
    const canvas = drawCertificateCanvas(d);
    const a = document.createElement('a');
    a.href = canvas.toDataURL('image/png');
    a.download = `PMQuest_Certificate_${d.fullName.replace(/[^a-z0-9]/gi, '_')}_${d.certId}.png`;
    a.click();
  };

  const handlePrintPdf = () => {
    const d = validateAndBuild();
    if (!d) return;
    const dataUrl = drawCertificateCanvas(d).toDataURL('image/png');
    const w = window.open('', '_blank', 'width=1000,height=720');
    if (w) {
      w.document.write(`<html><head><title>Certificate - ${d.fullName}</title><style>body{margin:0;display:flex;align-items:center;justify-content:center;background:#0f172a;min-height:100vh}img{max-width:100%;height:auto}@media print{body{background:#fff}}</style></head><body><img src="${dataUrl}" onload="window.print()" /></body></html>`);
      w.document.close();
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-lg rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden">
        <div className="px-6 py-4 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border-b border-amber-500/40 flex items-center justify-between text-white">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-amber-400" />
            <h2 className="font-display text-xl font-bold">Issue Completion Certificate</h2>
          </div>
          <button type="button" onClick={onClose} className="p-1.5 rounded-lg text-slate-400 hover:text-white"><X className="w-4 h-4" /></button>
        </div>

        <div className="p-6 space-y-4">
          <p className="text-xs text-slate-600 dark:text-slate-300">
            Confirm your details below to download a clean, shareable PNG certificate or print/save as PDF for LinkedIn and your portfolio.
          </p>

          {error && <div className="p-2.5 rounded-xl bg-rose-50 dark:bg-rose-500/15 text-xs font-semibold text-rose-600 dark:text-rose-300">{error}</div>}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1">Full Name *</label>
              <input value={fullName} onChange={(e) => setFullName(e.target.value)} className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-xs" />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1">Email Address *</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-xs" />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1">Title / Organization (Optional)</label>
            <input value={roleOrOrg} onChange={(e) => setRoleOrOrg(e.target.value)} placeholder="e.g., Product Manager • Acme Corp" className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-xs" />
          </div>

          <div className="p-4 rounded-xl bg-slate-900 text-white border border-amber-500/40 space-y-1">
            <div className={`text-[10px] font-bold uppercase tracking-widest ${cmeta.isTestOnly ? 'text-teal-400' : 'text-amber-400'}`}>
              {cmeta.heading}
            </div>
            <div className="text-[10px] font-semibold text-slate-400">{cmeta.badge}</div>
            <div className="font-display text-lg font-bold">{result.moduleName}</div>
            <div className="text-xs text-emerald-300">Certificate ID: {certId}</div>
          </div>

          <div className="flex flex-wrap justify-end gap-2 pt-2">
            <button type="button" onClick={handlePrintPdf} className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold inline-flex items-center gap-1.5">
              <Printer className="w-3.5 h-3.5" /> Print / Save PDF
            </button>
            <button type="button" onClick={handleDownloadPng} className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-bold inline-flex items-center gap-1.5">
              <Download className="w-3.5 h-3.5" /> Download PNG Certificate
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
