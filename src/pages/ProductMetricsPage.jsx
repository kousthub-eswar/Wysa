import React from 'react';
import { PRODUCT_METRICS_COPY } from '../data/copy';

export function ProductMetricsPage() {
  return (
    <div className="space-y-6">
      <header>
        <p className="text-xs font-medium uppercase tracking-wider text-sage-600 mb-1.5">
          PM Assignment Rationale
        </p>
        <h1 className="font-serif text-3xl text-ink mb-2">{PRODUCT_METRICS_COPY.title}</h1>
        <p className="text-sm text-ink-muted leading-relaxed">{PRODUCT_METRICS_COPY.subtitle}</p>
      </header>

      <section className="rounded-3xl bg-sage-50 border border-sage-200/80 p-5 sm:p-6">
        <p className="text-sm text-sage-700 leading-relaxed">
          <span className="font-semibold">Why we don’t optimise for report opens alone:</span>{' '}
          {PRODUCT_METRICS_COPY.principleNote}
        </p>
      </section>

      <section className="card-surface p-5 sm:p-6 divide-y divide-sand-200/80">
        {PRODUCT_METRICS_COPY.metrics.map((metric) => (
          <div key={metric.name} className="py-4 first:pt-0 last:pb-0 space-y-1.5">
            <h2 className="text-base font-medium text-ink">{metric.name}</h2>
            <p className="text-sm text-ink-muted leading-relaxed">
              <span className="font-medium text-ink">Why it matters:</span> {metric.why}
            </p>
            <p className="text-sm text-ink-muted leading-relaxed">
              <span className="font-medium text-ink">How we’d measure it:</span> {metric.how}
            </p>
            <p className="text-xs text-ink-subtle leading-relaxed">
              <span className="font-medium text-ink-muted">Guardrail:</span> {metric.watchFor}
            </p>
          </div>
        ))}
      </section>
    </div>
  );
}
