import React from 'react';
import { BellOff, ShieldCheck, RotateCcw } from 'lucide-react';
import { useReflectionStore } from '../state/useReflectionStore';
import { NOTIFICATION_PREVIEW } from '../data/copy';

function ToggleRow({ label, description, checked, onChange }) {
  return (
    <div className="flex items-start justify-between gap-4 py-3.5 first:pt-0 last:pb-0">
      <div className="min-w-0">
        <p className="text-sm font-medium text-ink">{label}</p>
        <p className="text-xs text-ink-muted mt-0.5 leading-relaxed">{description}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative shrink-0 w-11 h-6 rounded-full transition focus-ring ${
          checked ? 'bg-sage-500' : 'bg-sand-300'
        }`}
      >
        <span
          className={`block w-5 h-5 rounded-full bg-white shadow-soft transform transition ${
            checked ? 'translate-x-5' : 'translate-x-0.5'
          }`}
        />
      </button>
    </div>
  );
}

export function PreferencesPage() {
  const { state, updatePrefs, setHowItWorksOpen, showIntroAgain, setActiveNav, resetDemo } = useReflectionStore();
  const { prefs } = state;

  return (
    <div className="space-y-6">
      <header>
        <h1 className="font-serif text-3xl text-ink mb-2">Delivery & Privacy</h1>
        <p className="text-sm text-ink-muted leading-relaxed">
          Choose how quietly reflections show up—or pause them anytime with no reminders or guilt.
        </p>
      </header>

      {/* Cadence */}
      <section className="card-surface p-5 sm:p-6 divide-y divide-sand-200/80">
        <ToggleRow
          label="Weekly reflection reports"
          description="Available quietly in the app once a week."
          checked={prefs.weeklyEnabled}
          onChange={(val) => updatePrefs({ weeklyEnabled: val })}
        />
        {prefs.weeklyEnabled && (
          <div className="py-3.5 flex flex-wrap gap-3 text-xs">
            <label className="flex flex-col gap-1 text-ink-muted">
              Preferred day
              <select
                value={prefs.weeklyDay}
                onChange={(e) => updatePrefs({ weeklyDay: e.target.value })}
                className="rounded-xl border border-sand-300 bg-sand-50 px-3 py-1.5 text-sm text-ink focus-ring"
              >
                <option>Sunday</option>
                <option>Monday</option>
                <option>Friday</option>
                <option>Saturday</option>
              </select>
            </label>
            <label className="flex flex-col gap-1 text-ink-muted">
              Preferred time
              <select
                value={prefs.weeklyTime}
                onChange={(e) => updatePrefs({ weeklyTime: e.target.value })}
                className="rounded-xl border border-sand-300 bg-sand-50 px-3 py-1.5 text-sm text-ink focus-ring"
              >
                <option>Morning (9:00 AM)</option>
                <option>Afternoon (2:00 PM)</option>
                <option>Evening (7:00 PM)</option>
              </select>
            </label>
          </div>
        )}

        <ToggleRow
          label="Monthly reflection reports"
          description="A spacious digest once a month when you have check-ins to revisit."
          checked={prefs.monthlyEnabled}
          onChange={(val) => updatePrefs({ monthlyEnabled: val })}
        />
      </section>

      {/* Notifications & Quiet Preview */}
      <section className="card-surface p-5 sm:p-6 space-y-4">
        <ToggleRow
          label="Optional reminder notifications"
          description="Off by default. Gentle ping only when a new reflection is ready."
          checked={prefs.notificationsEnabled}
          onChange={(val) => updatePrefs({ notificationsEnabled: val })}
        />

        <div className="rounded-2xl bg-sand-100 border border-sand-300/60 p-4">
          <div className="flex items-center justify-between gap-2 mb-2.5">
            <span className="text-[11px] uppercase tracking-wider font-medium text-ink-subtle">
              Lock-screen preview (always private)
            </span>
            {!prefs.notificationsEnabled && (
              <span className="inline-flex items-center gap-1 text-[11px] text-ink-subtle">
                <BellOff className="w-3 h-3" /> Currently off
              </span>
            )}
          </div>

          <div className={`rounded-2xl bg-white border border-sand-300/80 p-3.5 shadow-soft ${!prefs.notificationsEnabled ? 'opacity-60' : ''}`}>
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="font-semibold text-ink">{NOTIFICATION_PREVIEW.weeklyTitle}</span>
              <span className="text-ink-subtle">now</span>
            </div>
            <p className="text-sm text-ink leading-snug">{NOTIFICATION_PREVIEW.weeklyBody}</p>
          </div>
          <p className="mt-2.5 text-xs text-ink-subtle">
            {NOTIFICATION_PREVIEW.weeklySubtle}
          </p>
        </div>
      </section>

      {/* Privacy & Pause */}
      <section className="card-surface p-5 sm:p-6 space-y-4">
        <div className="flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-sage-600 shrink-0 mt-0.5" />
          <div>
            <h2 className="text-sm font-semibold text-ink">Privacy & transparency</h2>
            <p className="text-xs text-ink-muted leading-relaxed mt-1">
              All sample conversations, insights, edits, and notes in this prototype stay in your browser’s local storage. No real AI model or backend receives anything.
            </p>
            <div className="mt-3 flex flex-wrap gap-3 text-xs">
              <button
                type="button"
                onClick={() => setHowItWorksOpen(true)}
                className="font-medium text-sage-600 hover:text-sage-700 underline underline-offset-4 focus-ring rounded-sm"
              >
                How insights are generated
              </button>
              <button
                type="button"
                onClick={() => {
                  showIntroAgain();
                  setActiveNav('reports');
                }}
                className="font-medium text-ink-muted hover:text-ink underline underline-offset-4 focus-ring rounded-sm"
              >
                Replay first-time intro
              </button>
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-sand-200 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-medium text-ink">Pause all reflection reports</p>
            <p className="text-xs text-ink-muted">You can resume anytime—nothing is lost.</p>
          </div>
          <button
            type="button"
            onClick={() => updatePrefs({ paused: !prefs.paused })}
            className={`rounded-full px-4 py-2 text-xs font-medium transition focus-ring ${
              prefs.paused
                ? 'bg-sage-500 hover:bg-sage-600 text-white'
                : 'border border-sand-300 bg-white text-ink hover:bg-sand-200/70'
            }`}
          >
            {prefs.paused ? 'Resume reports' : 'Pause reports'}
          </button>
        </div>

        <div className="pt-4 border-t border-sand-200 flex items-center justify-between gap-3 md:hidden">
          <span className="text-xs text-ink-muted">Reset all demo feedback & notes</span>
          <button
            type="button"
            onClick={resetDemo}
            className="inline-flex items-center gap-1 rounded-full border border-sand-300 px-3 py-1.5 text-xs text-ink-muted hover:text-ink focus-ring"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>
      </section>
    </div>
  );
}
