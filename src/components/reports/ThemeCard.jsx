import React, { useState } from 'react';
import { HelpCircle, Check, Pencil, EyeOff } from 'lucide-react';
import { useReflectionStore } from '../../state/useReflectionStore';

const TONE_DOT = {
  sage: 'bg-sage-500',
  clay: 'bg-clay-500',
  dusk: 'bg-dusk-500',
};

export function ThemeCard({ theme }) {
  const {
    state,
    markInsightRight,
    renameTheme,
    dismissTheme,
  } = useReflectionStore();

  const [showWhy, setShowWhy] = useState(false);
  const [editing, setEditing] = useState(false);
  const currentTitle = state.renamedThemes[theme.id] || theme.title;
  const [draftTitle, setDraftTitle] = useState(currentTitle);

  const feedback = state.insightFeedback[theme.id];
  const isRight = feedback === 'right';
  const isCorrected = Boolean(state.renamedThemes[theme.id]);

  const handleSaveEdit = (e) => {
    e.preventDefault();
    if (!draftTitle.trim()) return;
    renameTheme(theme.id, draftTitle);
    setEditing(false);
  };

  return (
    <article className="card-surface p-5 sm:p-6 transition">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3 min-w-0 flex-1">
          <span
            className={`mt-2 w-2.5 h-2.5 rounded-full shrink-0 ${TONE_DOT[theme.tone] || 'bg-sage-500'}`}
            aria-hidden="true"
          />
          <div className="min-w-0 flex-1">
            {editing ? (
              <form onSubmit={handleSaveEdit} className="space-y-2.5 mb-2">
                <label className="block text-xs font-medium text-ink-muted" htmlFor={`edit-${theme.id}`}>
                  Put this in your own words:
                </label>
                <input
                  id={`edit-${theme.id}`}
                  type="text"
                  value={draftTitle}
                  onChange={(e) => setDraftTitle(e.target.value)}
                  className="w-full rounded-xl border border-sand-400 bg-sand-50 px-3 py-2 text-sm text-ink focus-ring"
                  autoFocus
                />
                <div className="flex items-center gap-2">
                  <button
                    type="submit"
                    className="rounded-full bg-sage-500 hover:bg-sage-600 text-white text-xs font-medium px-3.5 py-1.5 transition focus-ring"
                  >
                    Save wording
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setDraftTitle(currentTitle);
                      setEditing(false);
                    }}
                    className="rounded-full text-ink-muted hover:text-ink text-xs px-3 py-1.5 transition focus-ring"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <h3 className="text-base font-medium text-ink leading-snug">{currentTitle}</h3>
                {isCorrected && (
                  <span className="text-[11px] rounded-full bg-sand-200 text-ink-muted px-2 py-0.5">
                    Edited by you
                  </span>
                )}
              </div>
            )}

            <p className="text-sm text-ink-muted leading-relaxed">{theme.summary}</p>
            <p className="text-xs text-ink-subtle mt-2">{theme.mentions}</p>
          </div>
        </div>
      </div>

      {/* Transparency trigger */}
      <div className="mt-4 pt-3 border-t border-sand-200/80">
        <button
          type="button"
          onClick={() => setShowWhy((prev) => !prev)}
          aria-expanded={showWhy}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-sage-600 hover:text-sage-700 transition focus-ring rounded-md"
        >
          <HelpCircle className="w-3.5 h-3.5" />
          Why am I seeing this?
        </button>

        {showWhy && (
          <div className="mt-2.5 rounded-2xl bg-sage-50/80 border border-sage-200/70 p-3.5 text-xs text-ink-muted leading-relaxed space-y-1.5">
            <p>
              <span className="font-medium text-sage-700">What informed this (fictional sample):</span>{' '}
              {theme.why}
            </p>
            {theme.snippet && (
              <p className="italic text-ink-subtle font-serif text-sm">{theme.snippet}</p>
            )}
          </div>
        )}

        {/* Three exact feedback actions */}
        <div className="mt-3.5 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => markInsightRight(theme.id)}
            aria-pressed={isRight}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition focus-ring ${
              isRight
                ? 'bg-sage-500 border-sage-500 text-white'
                : 'bg-white border-sand-300 text-ink-muted hover:text-ink hover:border-sand-400'
            }`}
          >
            <Check className="w-3.5 h-3.5" />
            This feels right
          </button>

          <button
            type="button"
            onClick={() => {
              setDraftTitle(currentTitle);
              setEditing(true);
            }}
            className="inline-flex items-center gap-1.5 rounded-full border border-sand-300 bg-white px-3 py-1.5 text-xs font-medium text-ink-muted hover:text-ink hover:border-sand-400 transition focus-ring"
          >
            <Pencil className="w-3.5 h-3.5" />
            Not quite accurate
          </button>

          <button
            type="button"
            onClick={() => dismissTheme(theme.id, currentTitle)}
            className="inline-flex items-center gap-1.5 rounded-full border border-transparent hover:border-sand-300 hover:bg-sand-200/70 px-3 py-1.5 text-xs text-ink-subtle hover:text-ink transition focus-ring"
          >
            <EyeOff className="w-3.5 h-3.5" />
            Hide this insight
          </button>
        </div>
      </div>
    </article>
  );
}
