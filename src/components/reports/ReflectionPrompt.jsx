import React from 'react';
import { useReflectionStore } from '../../state/useReflectionStore';

export function ReflectionPrompt({ noteKey, questions, heading = 'Optional reflection' }) {
  const { state, setNote } = useReflectionStore();
  const value = state.notes[noteKey] || '';

  return (
    <section className="card-muted p-5 sm:p-6">
      <div className="flex items-baseline justify-between gap-2 mb-3">
        <h2 className="text-sm font-semibold text-ink">{heading}</h2>
        <span className="text-xs text-ink-subtle">Completely optional</span>
      </div>

      <div className="space-y-2 mb-4">
        {questions.map((q) => (
          <p key={q} className="font-serif text-[17px] sm:text-lg text-ink leading-snug">
            {q}
          </p>
        ))}
      </div>

      <textarea
        rows={3}
        value={value}
        onChange={(e) => setNote(noteKey, e.target.value)}
        placeholder="Jot down a thought, a word, or leave this blank…"
        className="w-full rounded-2xl bg-white border border-sand-300 px-4 py-3 text-sm text-ink placeholder:text-ink-subtle/70 leading-relaxed focus-ring resize-y"
        aria-label={heading}
      />
      <p className="mt-2 text-xs text-ink-subtle">
        {value.trim()
          ? 'Saved locally in your browser for this prototype.'
          : 'Nothing is graded or sent anywhere.'}
      </p>
    </section>
  );
}
