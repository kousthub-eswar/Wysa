import React from 'react';
import { Sparkles } from 'lucide-react';
import { INTRO_COPY } from '../../data/copy';
import { useReflectionStore } from '../../state/useReflectionStore';

export function FirstTimeIntro() {
  const { state, dismissIntro } = useReflectionStore();
  if (state.introDismissed) return null;

  return (
    <section
      aria-label="Introduction to reflection reports"
      className="mb-8 rounded-3xl bg-sage-50/90 border border-sage-200/80 p-5 sm:p-6"
    >
      <div className="flex items-start gap-3">
        <span className="mt-0.5 rounded-full bg-white p-2 text-sage-600 shadow-soft shrink-0">
          <Sparkles className="w-4 h-4" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[11px] uppercase tracking-wider font-medium text-sage-600 mb-1">
            {INTRO_COPY.eyebrow}
          </p>
          <h2 className="font-serif text-xl sm:text-2xl text-ink leading-snug mb-2">
            {INTRO_COPY.title}
          </h2>
          <p className="text-sm text-ink-muted leading-relaxed mb-3">{INTRO_COPY.body}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-4">
            {INTRO_COPY.cadences.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl bg-white/80 border border-sage-200/70 px-3.5 py-2.5"
              >
                <p className="text-xs font-semibold text-sage-700 mb-0.5">{item.label}</p>
                <p className="text-xs text-ink-muted leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
          <ul className="space-y-1.5 mb-5">
            {INTRO_COPY.bullets.map((item) => (
              <li key={item} className="flex items-start gap-2 text-xs sm:text-sm text-ink-muted">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-sage-400 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={dismissIntro}
            className="rounded-full bg-sage-500 hover:bg-sage-600 text-white text-sm font-medium px-5 py-2 transition focus-ring"
          >
            {INTRO_COPY.cta}
          </button>
        </div>
      </div>
    </section>
  );
}
