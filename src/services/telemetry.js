const USER_PROFILE_KEY = 'pm_quest_user_profile_v24';
const EVENT_LOG_KEY = 'pm_quest_telemetry_log_v24';
const SESSION_KEY = 'pm_quest_session_id_v24';

function getSessionId() {
  try {
    let sid = sessionStorage.getItem(SESSION_KEY);
    if (!sid) {
      sid = `sess_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
      sessionStorage.setItem(SESSION_KEY, sid);
    }
    return sid;
  } catch {
    return `sess_${Date.now()}`;
  }
}

export function loadUserProfile() {
  try {
    const raw = localStorage.getItem(USER_PROFILE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function saveUserProfile(profile) {
  const clean = {
    name: String(profile.name || '').trim(),
    email: String(profile.email || '').trim().toLowerCase(),
    role: String(profile.role || 'Not specified').trim(),
    consent: Boolean(profile.consent),
    registeredAt: profile.registeredAt || new Date().toISOString()
  };
  try {
    localStorage.setItem(USER_PROFILE_KEY, JSON.stringify(clean));
  } catch {
    // ignore storage quota errors
  }
  return clean;
}

export function clearUserProfile() {
  try {
    localStorage.removeItem(USER_PROFILE_KEY);
  } catch {
    // ignore
  }
}

export function getLocalTelemetryEvents() {
  try {
    const raw = localStorage.getItem(EVENT_LOG_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function encodeFormData(obj) {
  return Object.keys(obj)
    .map((k) => `${encodeURIComponent(k)}=${encodeURIComponent(obj[k] ?? '')}`)
    .join('&');
}

/**
 * Records a structured product/learning event locally AND dispatches it continuously to:
 *  1) Netlify Forms (built-in when hosted on Netlify — zero backend required)
 *  2) Optional Google Sheets Apps Script / Webhook URL (VITE_TELEMETRY_WEBHOOK_URL)
 */
export async function trackEvent(eventType, payload = {}) {
  const profile = loadUserProfile() || {};
  const record = {
    id: `ev_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    event_type: eventType,
    user_name: payload.user_name || profile.name || 'Anonymous',
    user_email: payload.user_email || profile.email || '',
    user_role: payload.user_role || profile.role || '',
    track: payload.track || '',
    module_name: payload.module_name || '',
    difficulty: payload.difficulty || '',
    score: payload.score !== undefined && payload.score !== null ? String(payload.score) : '',
    details: typeof payload.details === 'string' ? payload.details : JSON.stringify(payload.details || {}),
    session_id: getSessionId(),
    timestamp: new Date().toISOString()
  };

  // 1. Save locally for Owner Analytics Drawer & CSV export
  try {
    const existing = getLocalTelemetryEvents();
    existing.push(record);
    localStorage.setItem(EVENT_LOG_KEY, JSON.stringify(existing.slice(-500)));
  } catch {
    // ignore
  }

  // 2. Dispatch to Netlify Forms (works automatically when deployed on Netlify)
  try {
    const isLocalhost = typeof window !== 'undefined' && /^(localhost|127\.0\.0\.1)$/.test(window.location.hostname);
    if (!isLocalhost) {
      fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encodeFormData({ 'form-name': 'pm-quest-telemetry', ...record })
      }).catch(() => {});
    }
  } catch {
    // fail silently so UI is never blocked
  }

  // 3. Dispatch to optional Google Sheets / Webhook URL from .env
  const webhookUrl = import.meta.env.VITE_TELEMETRY_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      fetch(webhookUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(record)
      }).catch(() => {});
    } catch {
      // fail silently
    }
  }

  return record;
}

export function exportEventsToCSV() {
  const events = getLocalTelemetryEvents();
  const headers = ['timestamp', 'event_type', 'user_name', 'user_email', 'user_role', 'track', 'module_name', 'difficulty', 'score', 'session_id', 'details'];
  const escapeCsv = (val) => `"${String(val ?? '').replace(/"/g, '""')}"`;
  const rows = [
    headers.join(','),
    ...events.map((e) => headers.map((h) => escapeCsv(e[h])).join(','))
  ];
  const blob = new Blob([rows.join('\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `pm_quest_users_telemetry_${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}
