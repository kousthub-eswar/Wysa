import React from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  Tooltip,
  Cell,
} from 'recharts';

function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const item = payload[0].payload;
  return (
    <div className="rounded-xl bg-white border border-sand-300 shadow-card px-3 py-2 text-xs max-w-[200px]">
      <p className="font-medium text-ink mb-0.5">{item.day}</p>
      <p className="text-ink-muted leading-snug">{item.note}</p>
    </div>
  );
}

export function ActivityChart({ days, summary }) {
  const chartData = days.map((d) => ({
    ...d,
    // Keep empty days as subtle resting pebbles instead of stark zero/failure
    visualValue: d.chats + d.reflections > 0 ? d.chats + d.reflections : 0.18,
    hasActivity: d.chats + d.reflections > 0,
  }));

  return (
    <section className="card-surface p-5 sm:p-6">
      <div className="flex items-baseline justify-between gap-4 mb-1">
        <h2 className="text-sm font-semibold text-ink">This week’s rhythm</h2>
        <span className="text-xs text-ink-subtle">No scores · just when you stopped by</span>
      </div>
      <p className="text-sm text-ink-muted leading-relaxed mb-5">{summary}</p>

      <div className="h-36 w-full" aria-label="Weekly check-in rhythm chart">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 6, right: 4, left: 4, bottom: 0 }} barCategoryGap="24%">
            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#56605B', fontSize: 12 }}
              dy={6}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(226, 236, 234, 0.35)', radius: 10 }} />
            <Bar dataKey="visualValue" radius={[10, 10, 10, 10]} maxBarSize={36}>
              {chartData.map((entry) => (
                <Cell
                  key={entry.day}
                  fill={entry.hasActivity ? '#4F7B75' : '#E6E2D9'}
                  fillOpacity={entry.hasActivity ? 0.85 : 0.7}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <p className="mt-3 text-xs text-ink-subtle">
        Hover or tap a day to see a brief note. Quiet days are simply rest days.
      </p>
    </section>
  );
}
