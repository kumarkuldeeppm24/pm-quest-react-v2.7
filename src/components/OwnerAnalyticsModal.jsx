import React from 'react';
import { X, Download, Users, CheckCircle2, ClipboardCheck, Activity } from 'lucide-react';
import { getLocalTelemetryEvents, exportEventsToCSV } from '../services/telemetry';

export default function OwnerAnalyticsModal({ onClose }) {
  const events = getLocalTelemetryEvents();
  const uniqueEmails = new Set(events.map((e) => e.user_email).filter(Boolean));
  const assessments = events.filter((e) => e.event_type === 'assessment_completed');
  const modules = events.filter((e) => e.event_type === 'module_completed');

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-3xl max-h-[85vh] rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">Owner Analytics &amp; Captured Learner Data</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Live events also stream automatically to Netlify Forms (when deployed on Netlify) and your optional Google Sheets webhook.
            </p>
          </div>
          <button type="button" onClick={onClose} className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-5">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
              <div className="text-xs text-slate-500 flex items-center gap-1"><Users className="w-3.5 h-3.5" /> Unique Emails</div>
              <div className="font-display text-2xl font-bold text-indigo-600 dark:text-indigo-400 mt-1">{uniqueEmails.size}</div>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
              <div className="text-xs text-slate-500 flex items-center gap-1"><Activity className="w-3.5 h-3.5" /> Total Events</div>
              <div className="font-display text-2xl font-bold text-slate-900 dark:text-white mt-1">{events.length}</div>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
              <div className="text-xs text-slate-500 flex items-center gap-1"><CheckCircle2 className="w-3.5 h-3.5" /> Modules Done</div>
              <div className="font-display text-2xl font-bold text-emerald-600 dark:text-emerald-400 mt-1">{modules.length}</div>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
              <div className="text-xs text-slate-500 flex items-center gap-1"><ClipboardCheck className="w-3.5 h-3.5" /> Assessments</div>
              <div className="font-display text-2xl font-bold text-violet-600 dark:text-violet-400 mt-1">{assessments.length}</div>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">Recent Captured Events (This Browser)</h3>
              <button
                type="button"
                onClick={exportEventsToCSV}
                className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold inline-flex items-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" /> Export CSV
              </button>
            </div>
            {events.length === 0 ? (
              <p className="text-xs text-slate-500 py-6 text-center">No events captured in this browser yet.</p>
            ) : (
              <div className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 dark:bg-slate-950 text-slate-500 border-b border-slate-200 dark:border-slate-800">
                    <tr>
                      <th className="py-2 px-3">Event</th>
                      <th className="py-2 px-3">User</th>
                      <th className="py-2 px-3">Email</th>
                      <th className="py-2 px-3">Module / Score</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                    {[...events].reverse().slice(0, 25).map((ev) => (
                      <tr key={ev.id}>
                        <td className="py-2 px-3 font-semibold text-indigo-600 dark:text-indigo-400">{ev.event_type}</td>
                        <td className="py-2 px-3 text-slate-900 dark:text-white">{ev.user_name}</td>
                        <td className="py-2 px-3 text-slate-600 dark:text-slate-300">{ev.user_email}</td>
                        <td className="py-2 px-3 text-slate-600 dark:text-slate-300">
                          {ev.module_name || ev.track || '—'} {ev.score ? `(${ev.score})` : ''}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
