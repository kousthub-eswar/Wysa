import React, { useState } from 'react';
import { Plus, X } from 'lucide-react';
import { useReflectionStore } from '../../state/useReflectionStore';

export function IntentionsList() {
  const { state, addIntention, removeIntention } = useReflectionStore();
  const [draft, setDraft] = useState('');

  const items = state.intentions[state.personaId] || [];

  const handleAdd = (e) => {
    e.preventDefault();
    if (!draft.trim()) return;
    addIntention(draft);
    setDraft('');
  };

  return (
    <section className="card-surface p-5 sm:p-6">
      <div className="flex items-baseline justify-between gap-2 mb-1">
        <h2 className="text-sm font-semibold text-ink">Optional intentions for next month</h2>
        <span className="text-xs text-ink-subtle">No goals or deadlines</span>
      </div>
      <p className="text-xs text-ink-subtle mb-4">
        Light reminders of how you’d like to care for yourself—add, change, or skip anytime.
      </p>

      {items.length > 0 && (
        <ul className="space-y-2 mb-4">
          {items.map((item, idx) => (
            <li
              key={`${item}-${idx}`}
              className="flex items-center justify-between gap-3 rounded-2xl bg-sand-100 border border-sand-300/60 px-4 py-2.5 text-sm text-ink"
            >
              <span>{item}</span>
              <button
                type="button"
                onClick={() => removeIntention(idx)}
                aria-label={`Remove intention: ${item}`}
                className="text-ink-subtle hover:text-ink transition focus-ring rounded-full p-1 shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </li>
          ))}
        </ul>
      )}

      <form onSubmit={handleAdd} className="flex gap-2">
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Add a gentle intention…"
          className="flex-1 rounded-full bg-sand-50 border border-sand-300 px-4 py-2 text-sm text-ink placeholder:text-ink-subtle/70 focus-ring"
        />
        <button
          type="submit"
          className="inline-flex items-center gap-1 rounded-full bg-sage-500 hover:bg-sage-600 text-white text-sm font-medium px-4 py-2 transition focus-ring shrink-0"
        >
          <Plus className="w-4 h-4" />
          Add
        </button>
      </form>
    </section>
  );
}
