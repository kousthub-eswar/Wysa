import React from 'react';
import { X } from 'lucide-react';
import { useReflectionStore } from '../../state/useReflectionStore';

export function Toast() {
  const { toast, setToast } = useReflectionStore();
  if (!toast) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-md"
    >
      <div className="flex items-center justify-between gap-3 rounded-2xl bg-ink text-sand-50 px-4 py-3 shadow-card text-sm">
        <span className="leading-snug">{toast.message}</span>
        <div className="flex items-center gap-2 shrink-0">
          {toast.undoFn && (
            <button
              type="button"
              onClick={() => {
                toast.undoFn();
                setToast(null);
              }}
              className="rounded-lg bg-white/15 hover:bg-white/25 px-2.5 py-1 text-xs font-medium text-white transition focus-ring"
            >
              Undo
            </button>
          )}
          <button
            type="button"
            onClick={() => setToast(null)}
            aria-label="Dismiss notification"
            className="text-sand-300 hover:text-white transition focus-ring rounded-md p-0.5"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
