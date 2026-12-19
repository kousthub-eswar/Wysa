import React from 'react';
import { Bookmark, BookmarkCheck } from 'lucide-react';
import { useReflectionStore } from '../../state/useReflectionStore';

export function StrategyList({ strategies, title = 'Helpful moments & strategies' }) {
  const { state, toggleSaveStrategy } = useReflectionStore();

  if (!strategies?.length) return null;

  return (
    <section className="card-surface p-5 sm:p-6">
      <h2 className="text-sm font-semibold text-ink mb-1">{title}</h2>
      <p className="text-xs text-ink-subtle mb-4">
        Small things you mentioned felt steadying—kept here in case you want to return to them.
      </p>

      <ul className="divide-y divide-sand-200/80">
        {strategies.map((item) => {
          const saved = Boolean(state.savedStrategies[item.id]);
          return (
            <li key={item.id} className="py-3 first:pt-0 last:pb-0 flex items-start justify-between gap-4">
              <div className="min-w-0">
                <p className="text-sm font-medium text-ink">{item.title}</p>
                <p className="text-sm text-ink-muted mt-0.5 leading-relaxed">{item.context}</p>
                {item.count && <p className="text-xs text-ink-subtle mt-1">{item.count}</p>}
              </div>
              <button
                type="button"
                onClick={() => toggleSaveStrategy(item.id, item.title)}
                aria-pressed={saved}
                aria-label={saved ? `Remove ${item.title} from saved` : `Save ${item.title}`}
                className={`shrink-0 inline-flex items-center gap-1 rounded-full border px-3 py-1.5 text-xs transition focus-ring ${
                  saved
                    ? 'bg-clay-50 border-clay-400/60 text-clay-600 font-medium'
                    : 'bg-white border-sand-300 text-ink-muted hover:text-ink'
                }`}
              >
                {saved ? <BookmarkCheck className="w-3.5 h-3.5" /> : <Bookmark className="w-3.5 h-3.5" />}
                <span className="hidden sm:inline">{saved ? 'Saved' : 'Save'}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
