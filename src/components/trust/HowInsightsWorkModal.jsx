import React from 'react';
import { ShieldCheck, Info } from 'lucide-react';
import { Modal } from '../common/Modal';
import { TRUST_COPY, SUPPORT_NOTE } from '../../data/copy';
import { useReflectionStore } from '../../state/useReflectionStore';

export function HowInsightsWorkModal() {
  const { howItWorksOpen, setHowItWorksOpen } = useReflectionStore();

  return (
    <Modal
      open={howItWorksOpen}
      onClose={() => setHowItWorksOpen(false)}
      title={TRUST_COPY.modalTitle}
    >
      <p className="text-ink-muted text-[15px] leading-relaxed mb-5">{TRUST_COPY.intro}</p>

      <div className="space-y-4">
        {TRUST_COPY.pillars.map((pillar) => (
          <div key={pillar.title} className="rounded-2xl bg-sand-100 border border-sand-300/60 p-4">
            <h3 className="text-sm font-semibold text-ink mb-1">{pillar.title}</h3>
            <p className="text-sm text-ink-muted leading-relaxed">{pillar.body}</p>
          </div>
        ))}
      </div>

      <div className="mt-5 rounded-2xl bg-sage-50 border border-sage-200/70 p-4 flex gap-3">
        <Info className="w-4 h-4 text-sage-600 shrink-0 mt-0.5" />
        <p className="text-xs text-sage-700 leading-relaxed">{TRUST_COPY.disclaimer}</p>
      </div>

      <div className="mt-5 pt-4 border-t border-sand-200">
        <div className="flex items-center gap-2 mb-2">
          <ShieldCheck className="w-4 h-4 text-sage-600" />
          <h4 className="text-sm font-medium text-ink">{SUPPORT_NOTE.title}</h4>
        </div>
        <p className="text-xs text-ink-muted leading-relaxed mb-2">{SUPPORT_NOTE.body}</p>
        <ul className="space-y-1">
          {SUPPORT_NOTE.resources.map((item) => (
            <li key={item.label} className="text-xs text-ink-muted">
              <span className="font-medium text-ink">{item.label}:</span> {item.detail}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 flex justify-end">
        <button
          type="button"
          onClick={() => setHowItWorksOpen(false)}
          className="rounded-full bg-sage-500 hover:bg-sage-600 text-white text-sm font-medium px-5 py-2.5 transition focus-ring"
        >
          Close
        </button>
      </div>
    </Modal>
  );
}
