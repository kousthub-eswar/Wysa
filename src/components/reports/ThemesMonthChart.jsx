import React, { useState } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
} from 'recharts';
import { HelpCircle, Check, Pencil, EyeOff } from 'lucide-react';
import { useReflectionStore } from '../../state/useReflectionStore';

function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const item = payload[0].payload;
  return (
    <div className="rounded-xl bg-white border border-sand-300 shadow-card px-3 py-2 text-xs">
      <p className="font-medium text-ink">{item.displayName}</p>
      <p className="text-ink-muted">Mentioned in {item.count} check-ins</p>
    </div>
  );
}

export function ThemesMonthChart({ themes }) {
  const { state, markInsightRight, renameTheme, dismissTheme } = useReflectionStore();
  const [expandedId, setExpandedId] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [draftTitle, setDraftTitle] = useState('');

  const visibleThemes = themes
    .filter((t) => !state.dismissedThemes[t.id])
    .map((t) => ({
      ...t,
      displayName: state.renamedThemes[t.id] || t.name,
    }));

  if (!visibleThemes.length) {
    return null;
  }

  return (
    <section className="card-surface p-5 sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
        <h2 className="text-sm font-semibold text-ink">Themes that came up</h2>
        <span className="text-xs text-ink-subtle">Topic mentions only · not mood scores</span>
      </div>
      <p className="text-sm text-ink-muted mb-5">
        Topics you returned to this month. Select any theme below to see why it appeared or adjust the wording.
      </p>

      <div className="w-full" style={{ height: Math.max(150, visibleThemes.length * 46) }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={visibleThemes}
            layout="vertical"
            margin={{ top: 4, right: 16, left: 4, bottom: 4 }}
            barCategoryGap="24%"
          >
            <XAxis type="number" hide allowDecimals={false} />
            <YAxis
              type="category"
              dataKey="displayName"
              width={132}
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#2C302E', fontSize: 12.5 }}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(242, 240, 235, 0.7)', radius: 8 }} />
            <Bar dataKey="count" radius={[10, 10, 10, 10]} maxBarSize={26}>
              {visibleThemes.map((entry) => (
                <Cell key={entry.id} fill={entry.fill} fillOpacity={0.86} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Simple interactive list underneath for transparency & feedback */}
      <div className="mt-5 pt-4 border-t border-sand-200 divide-y divide-sand-200/80">
        {visibleThemes.map((item) => {
          const isExpanded = expandedId === item.id;
          const isEditing = editingId === item.id;
          const isRight = state.insightFeedback[item.id] === 'right';

          return (
            <div key={item.id} className="py-3 first:pt-0 last:pb-0">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-ink">{item.displayName}</p>
                  <p className="text-xs text-ink-muted mt-0.5">{item.summary}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setExpandedId(isExpanded ? null : item.id)}
                  className="inline-flex items-center gap-1 text-xs font-medium text-sage-600 hover:text-sage-700 transition focus-ring rounded-md shrink-0"
                >
                  <HelpCircle className="w-3.5 h-3.5" />
                  Why am I seeing this?
                </button>
              </div>

              {isExpanded && (
                <div className="mt-2.5 rounded-2xl bg-sage-50/80 border border-sage-200/70 p-3 text-xs text-ink-muted">
                  <span className="font-medium text-sage-700">Evidence (fictional sample):</span> {item.why}
                </div>
              )}

              {isEditing ? (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    renameTheme(item.id, draftTitle);
                    setEditingId(null);
                  }}
                  className="mt-2.5 flex flex-wrap items-center gap-2"
                >
                  <input
                    type="text"
                    value={draftTitle}
                    onChange={(e) => setDraftTitle(e.target.value)}
                    className="flex-1 min-w-[180px] rounded-xl border border-sand-400 bg-sand-50 px-3 py-1.5 text-xs text-ink focus-ring"
                    autoFocus
                  />
                  <button
                    type="submit"
                    className="rounded-full bg-sage-500 hover:bg-sage-600 text-white text-xs font-medium px-3 py-1.5 transition focus-ring"
                  >
                    Save
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingId(null)}
                    className="text-xs text-ink-muted hover:text-ink px-2 py-1 focus-ring rounded-md"
                  >
                    Cancel
                  </button>
                </form>
              ) : (
                <div className="mt-2.5 flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => markInsightRight(item.id)}
                    aria-pressed={isRight}
                    className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-medium transition focus-ring ${
                      isRight
                        ? 'bg-sage-500 border-sage-500 text-white'
                        : 'bg-white border-sand-300 text-ink-muted hover:text-ink'
                    }`}
                  >
                    <Check className="w-3 h-3" />
                    This feels right
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setDraftTitle(item.displayName);
                      setEditingId(item.id);
                    }}
                    className="inline-flex items-center gap-1 rounded-full border border-sand-300 bg-white px-2.5 py-1 text-[11px] font-medium text-ink-muted hover:text-ink transition focus-ring"
                  >
                    <Pencil className="w-3 h-3" />
                    Not quite accurate
                  </button>
                  <button
                    type="button"
                    onClick={() => dismissTheme(item.id, item.displayName)}
                    className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] text-ink-subtle hover:text-ink hover:bg-sand-200/70 transition focus-ring"
                  >
                    <EyeOff className="w-3 h-3" />
                    Hide this insight
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
