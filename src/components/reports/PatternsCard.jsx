import React, { useState } from 'react';
import { HelpCircle, Check, Pencil, EyeOff, RotateCcw } from 'lucide-react';
import { useReflectionStore } from '../../state/useReflectionStore';

export function PatternsCard({ patterns }) {
  const { state, markInsightRight, renameTheme, dismissTheme, restoreAllThemesForIds } = useReflectionStore();
  const [expandedWhy, setExpandedWhy] = useState({});
  const [editingId, setEditingId] = useState(null);
  const [draftTitle, setDraftTitle] = useState('');

  if (!patterns?.length) return null;

  const visible = patterns.filter((p) => !state.dismissedThemes[p.id]);
  const hiddenCount = patterns.length - visible.length;

  return (
    <section className="card-surface p-5 sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
        <div>
          <h2 className="text-sm font-semibold text-ink">Possible shifts across the month</h2>
          <p className="text-xs text-ink-subtle mt-0.5">
            Only shown when enough check-ins exist. Tentative observations—never a progress score.
          </p>
        </div>
        {hiddenCount > 0 && visible.length > 0 && (
          <button
            type="button"
            onClick={() => restoreAllThemesForIds(patterns.map((p) => p.id))}
            className="inline-flex items-center gap-1 text-xs font-medium text-sage-600 hover:text-sage-700 transition focus-ring rounded-md"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Restore {hiddenCount} hidden
          </button>
        )}
      </div>

      {visible.length === 0 ? (
        <div className="rounded-2xl bg-sand-100 border border-sand-300/60 p-4 text-center">
          <p className="text-sm text-ink-muted mb-2">
            All monthly observations are tucked away.
          </p>
          <button
            type="button"
            onClick={() => restoreAllThemesForIds(patterns.map((p) => p.id))}
            className="text-xs font-medium text-sage-600 hover:text-sage-700 underline underline-offset-2 focus-ring rounded-md"
          >
            Show them again
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {visible.map((pattern) => {
            const showWhy = Boolean(expandedWhy[pattern.id]);
            const isRight = state.insightFeedback[pattern.id] === 'right';
            const displayTitle = state.renamedThemes[pattern.id] || pattern.title;
            const isCorrected = Boolean(state.renamedThemes[pattern.id]);
            const isEditing = editingId === pattern.id;

            return (
              <div key={pattern.id} className="rounded-2xl bg-sand-100 border border-sand-300/60 p-4">
                {isEditing ? (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      renameTheme(pattern.id, draftTitle);
                      setEditingId(null);
                    }}
                    className="space-y-2 mb-2"
                  >
                    <label className="block text-xs font-medium text-ink-muted" htmlFor={`edit-p-${pattern.id}`}>
                      Put this observation in your own words:
                    </label>
                    <input
                      id={`edit-p-${pattern.id}`}
                      type="text"
                      value={draftTitle}
                      onChange={(e) => setDraftTitle(e.target.value)}
                      className="w-full rounded-xl border border-sand-400 bg-white px-3 py-1.5 text-sm text-ink focus-ring"
                      autoFocus
                    />
                    <div className="flex items-center gap-2">
                      <button
                        type="submit"
                        className="rounded-full bg-sage-500 hover:bg-sage-600 text-white text-xs font-medium px-3 py-1 transition focus-ring"
                      >
                        Save wording
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingId(null)}
                        className="text-xs text-ink-muted hover:text-ink px-2 py-1 focus-ring rounded-md"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <h3 className="text-sm font-medium text-ink">{displayTitle}</h3>
                    {isCorrected && (
                      <span className="text-[11px] rounded-full bg-sand-200 text-ink-muted px-2 py-0.5">
                        Edited by you
                      </span>
                    )}
                  </div>
                )}

                <p className="text-sm text-ink-muted leading-relaxed">{pattern.description}</p>

                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    aria-expanded={showWhy}
                    onClick={() => setExpandedWhy((prev) => ({ ...prev, [pattern.id]: !prev[pattern.id] }))}
                    className="inline-flex items-center gap-1 text-xs font-medium text-sage-600 hover:text-sage-700 transition focus-ring rounded-md mr-1"
                  >
                    <HelpCircle className="w-3.5 h-3.5" />
                    Why am I seeing this?
                  </button>
                  <button
                    type="button"
                    aria-pressed={isRight}
                    onClick={() => markInsightRight(pattern.id)}
                    className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-medium transition focus-ring ${
                      isRight
                        ? 'bg-sage-500 border-sage-500 text-white'
                        : 'bg-white border-sand-300 text-ink-muted hover:text-ink'
                    }`}
                  >
                    <Check className="w-3 h-3" />
                    This feels right
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setDraftTitle(displayTitle);
                      setEditingId(pattern.id);
                    }}
                    className="inline-flex items-center gap-1 rounded-full border border-sand-300 bg-white px-2.5 py-1 text-[11px] font-medium text-ink-muted hover:text-ink transition focus-ring"
                  >
                    <Pencil className="w-3 h-3" />
                    Not quite accurate
                  </button>
                  <button
                    type="button"
                    onClick={() => dismissTheme(pattern.id, displayTitle)}
                    className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] text-ink-subtle hover:text-ink hover:bg-sand-200 transition focus-ring"
                  >
                    <EyeOff className="w-3 h-3" />
                    Hide this insight
                  </button>
                </div>

                {showWhy && (
                  <p className="mt-2.5 rounded-xl bg-sage-50 border border-sage-200/70 px-3 py-2 text-xs text-ink-muted">
                    <span className="font-medium text-sage-700">Evidence (fictional sample):</span> {pattern.why}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
