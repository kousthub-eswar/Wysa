import React from 'react';
import { useReflectionStore } from '../../state/useReflectionStore';

const OPTIONS = [
  { id: 'very', label: 'Very useful' },
  { id: 'somewhat', label: 'Somewhat useful' },
  { id: 'not', label: 'Not useful' },
];

export function UsefulnessCheck({ reportKey }) {
  const { state, setUsefulnessRating } = useReflectionStore();
  const selected = state.usefulnessRatings?.[reportKey];

  return (
    <section
      aria-label="Report usefulness feedback"
      className="rounded-3xl bg-sand-200/55 border border-sand-300/60 px-5 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
    >
      <div>
        <p className="text-sm font-medium text-ink">Did this reflection feel useful?</p>
        <p className="text-xs text-ink-subtle mt-0.5">
          {selected
            ? 'Thank you — saved locally in this prototype.'
            : 'Optional — helps us understand if the summary felt supportive.'}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2 shrink-0">
        {OPTIONS.map((opt) => {
          const active = selected === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              aria-pressed={active}
              onClick={() => setUsefulnessRating(reportKey, opt.id)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium border transition focus-ring ${
                active
                  ? 'bg-sage-500 border-sage-500 text-white'
                  : 'bg-white border-sand-300 text-ink-muted hover:text-ink hover:border-sand-400'
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    </section>
  );
}
