import React from 'react';
import { Check } from 'lucide-react';
import { useReflectionStore } from '../../state/useReflectionStore';

export function SuggestedAction({ action }) {
  const { state, setActionChoice } = useReflectionStore();
  if (!action) return null;

  const choice = state.actionChoices[action.id];

  return (
    <section className="rounded-3xl bg-clay-50/70 border border-clay-100 p-5 sm:p-6">
      <p className="text-[11px] uppercase tracking-wider font-medium text-clay-600 mb-1.5">
        One small optional idea
      </p>
      <h2 className="text-base font-medium text-ink mb-1.5">{action.title}</h2>
      <p className="text-sm text-ink-muted leading-relaxed">{action.description}</p>
      {action.why && <p className="text-xs text-ink-subtle mt-2">{action.why}</p>}

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setActionChoice(action.id, choice === 'accepted' ? undefined : 'accepted')}
          aria-pressed={choice === 'accepted'}
          className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium transition focus-ring ${
            choice === 'accepted'
              ? 'bg-clay-500 text-white'
              : 'bg-white border border-sand-300 text-ink hover:border-clay-400'
          }`}
        >
          {choice === 'accepted' && <Check className="w-3.5 h-3.5" />}
          {choice === 'accepted' ? 'Keeping this in mind' : 'Sounds gentle enough'}
        </button>

        <button
          type="button"
          onClick={() => setActionChoice(action.id, choice === 'skipped' ? undefined : 'skipped')}
          aria-pressed={choice === 'skipped'}
          className={`rounded-full px-3.5 py-1.5 text-xs transition focus-ring ${
            choice === 'skipped'
              ? 'bg-sand-300/70 text-ink font-medium'
              : 'text-ink-subtle hover:text-ink hover:bg-white/60'
          }`}
        >
          {choice === 'skipped' ? 'Skipped for now' : 'Not for me right now'}
        </button>
      </div>
    </section>
  );
}
