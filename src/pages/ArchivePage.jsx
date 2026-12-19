import React from 'react';
import { Calendar, ArrowRight } from 'lucide-react';
import { useReflectionStore } from '../state/useReflectionStore';

export function ArchivePage() {
  const { persona, setActiveNav, setPeriodType } = useReflectionStore();

  return (
    <div className="space-y-6">
      <header>
        <h1 className="font-serif text-3xl text-ink mb-2">Past Reflections</h1>
        <p className="text-sm text-ink-muted leading-relaxed">
          A quiet shelf of previous weekly and monthly summaries for {persona.name} (fictional sample data).
        </p>
      </header>

      <div className="space-y-3">
        <button
          type="button"
          onClick={() => {
            setPeriodType('weekly');
            setActiveNav('reports');
          }}
          className="w-full text-left card-surface p-5 flex items-center justify-between gap-4 hover:border-sage-200 transition focus-ring"
        >
          <div>
            <span className="text-[11px] uppercase tracking-wider font-medium text-sage-600">
              Latest Weekly
            </span>
            <p className="text-base font-medium text-ink mt-0.5">{persona.weekly.periodLabel}</p>
            <p className="text-xs text-ink-subtle mt-0.5">{persona.weekly.contextNote}</p>
          </div>
          <ArrowRight className="w-4 h-4 text-ink-subtle shrink-0" />
        </button>

        <button
          type="button"
          onClick={() => {
            setPeriodType('monthly');
            setActiveNav('reports');
          }}
          className="w-full text-left card-surface p-5 flex items-center justify-between gap-4 hover:border-sage-200 transition focus-ring"
        >
          <div>
            <span className="text-[11px] uppercase tracking-wider font-medium text-clay-600">
              Latest Monthly
            </span>
            <p className="text-base font-medium text-ink mt-0.5">{persona.monthly.periodLabel}</p>
            <p className="text-xs text-ink-subtle mt-0.5">{persona.monthly.contextNote}</p>
          </div>
          <ArrowRight className="w-4 h-4 text-ink-subtle shrink-0" />
        </button>
      </div>

      {persona.archive.length > 0 ? (
        <section className="card-surface p-5 sm:p-6">
          <h2 className="text-sm font-semibold text-ink mb-4">Earlier snapshots</h2>
          <ul className="divide-y divide-sand-200/80">
            {persona.archive.map((item) => (
              <li key={item.id} className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3">
                <div className="flex items-start gap-3">
                  <Calendar className="w-4 h-4 text-ink-subtle mt-0.5 shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-ink">{item.label}</p>
                    <p className="text-xs text-ink-subtle">{item.note}</p>
                  </div>
                </div>
                <span className="text-[11px] rounded-full bg-sand-200 text-ink-muted px-2.5 py-0.5 shrink-0">
                  {item.type}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-ink-subtle">
            Archive entries are illustrative placeholders in this frontend prototype.
          </p>
        </section>
      ) : (
        <section className="card-muted p-6 text-center">
          <p className="text-sm text-ink-muted">
            No earlier reports for {persona.name} yet. New reflections appear quietly here as history builds—never backfilled or guessed.
          </p>
        </section>
      )}
    </div>
  );
}
