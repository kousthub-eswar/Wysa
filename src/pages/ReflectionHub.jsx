import React from 'react';
import { RotateCcw, PauseCircle } from 'lucide-react';
import { useReflectionStore } from '../state/useReflectionStore';
import { PERSONA_LIST } from '../data/personas';
import { FirstTimeIntro } from '../components/reports/FirstTimeIntro';
import { ActivityChart } from '../components/reports/ActivityChart';
import { ThemeCard } from '../components/reports/ThemeCard';
import { ThemesMonthChart } from '../components/reports/ThemesMonthChart';
import { PatternsCard } from '../components/reports/PatternsCard';
import { StrategyList } from '../components/reports/StrategyList';
import { ReflectionPrompt } from '../components/reports/ReflectionPrompt';
import { SuggestedAction } from '../components/reports/SuggestedAction';
import { IntentionsList } from '../components/reports/IntentionsList';
import { UsefulnessCheck } from '../components/reports/UsefulnessCheck';

export function ReflectionHub() {
  const {
    state,
    persona,
    setPersonaId,
    periodType,
    setPeriodType,
    restoreAllThemesForIds,
    setHowItWorksOpen,
    setActiveNav,
    updatePrefs,
  } = useReflectionStore();

  const weekly = persona.weekly;
  const monthly = persona.monthly;

  const visibleWeeklyThemes = weekly.themes.filter((t) => !state.dismissedThemes[t.id]);
  const hiddenWeeklyCount = weekly.themes.length - visibleWeeklyThemes.length;

  const visibleMonthlyThemes = monthly.themeCounts.filter((t) => !state.dismissedThemes[t.id]);
  const hiddenMonthlyCount = monthly.themeCounts.length - visibleMonthlyThemes.length;

  const isPaused = state.prefs.paused;

  return (
    <div className="space-y-6">
      <FirstTimeIntro />

      {/* Quiet, discoverable sample profile selector (desktop & mobile) */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-1">
        <span className="text-xs text-ink-subtle">Sample profile (fictional data):</span>
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Switch fictional demo profile">
          {PERSONA_LIST.map((p) => {
            const selected = p.id === persona.id;
            return (
              <button
                key={p.id}
                type="button"
                aria-pressed={selected}
                onClick={() => setPersonaId(p.id)}
                title={p.shortDesc}
                className={`px-3 py-1 rounded-full text-xs border transition focus-ring ${
                  selected
                    ? 'bg-white border-sage-200 text-ink font-medium shadow-soft'
                    : 'bg-sand-200/70 border-transparent text-ink-muted hover:text-ink'
                }`}
              >
                {p.name} · {p.badge}
              </button>
            );
          })}
        </div>
      </div>

      {/* Calm paused notice */}
      {isPaused && (
        <div className="rounded-3xl bg-sand-200/80 border border-sand-300 p-6 text-center space-y-3">
          <PauseCircle className="w-7 h-7 text-ink-subtle mx-auto" />
          <h2 className="font-serif text-xl text-ink">Reports are paused right now</h2>
          <p className="text-sm text-ink-muted max-w-md mx-auto leading-relaxed">
            You won’t receive any weekly or monthly reflections until you choose to turn them back on. Take all the time you need.
          </p>
          <button
            type="button"
            onClick={() => updatePrefs({ paused: false })}
            className="rounded-full bg-sage-500 hover:bg-sage-600 text-white text-sm font-medium px-5 py-2 transition focus-ring"
          >
            Resume reports whenever ready
          </button>
        </div>
      )}

      {!isPaused && (
        <>
          {/* Period Toggle */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label="Report period"
              className="inline-flex items-center bg-sand-200/80 p-1 rounded-full border border-sand-300/60"
            >
              <button
                type="button"
                role="tab"
                aria-selected={periodType === 'weekly'}
                onClick={() => setPeriodType('weekly')}
                className={`px-4 py-1.5 rounded-full text-sm transition focus-ring ${
                  periodType === 'weekly'
                    ? 'bg-white text-ink font-medium shadow-soft'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                Weekly
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={periodType === 'monthly'}
                onClick={() => setPeriodType('monthly')}
                className={`px-4 py-1.5 rounded-full text-sm transition focus-ring ${
                  periodType === 'monthly'
                    ? 'bg-white text-ink font-medium shadow-soft'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                Monthly
              </button>
            </div>

            <span className="text-xs text-ink-subtle">
              Fictional sample · {persona.name} ({persona.badge})
            </span>
          </div>

          {/* WEEKLY REPORT */}
          {periodType === 'weekly' && !state.prefs.weeklyEnabled && (
            <div className="card-muted p-6 text-center space-y-3">
              <h2 className="font-serif text-xl text-ink">Weekly reflections are turned off</h2>
              <p className="text-sm text-ink-muted max-w-md mx-auto leading-relaxed">
                You chose to skip weekly summaries. You can turn them back on anytime from Settings or right here.
              </p>
              <button
                type="button"
                onClick={() => updatePrefs({ weeklyEnabled: true })}
                className="rounded-full bg-sage-500 hover:bg-sage-600 text-white text-sm font-medium px-5 py-2 transition focus-ring"
              >
                Turn weekly reflections back on
              </button>
            </div>
          )}

          {periodType === 'weekly' && state.prefs.weeklyEnabled && (
            <div className="space-y-6">
              <header className="pt-1 pb-1">
                <p className="text-xs font-medium uppercase tracking-wider text-sage-600 mb-1.5">
                  Weekly pause · {weekly.periodLabel}
                </p>
                <h1 className="font-serif text-3xl sm:text-[34px] text-ink leading-tight mb-2">
                  {weekly.greeting}
                </h1>
                <p className="text-sm text-ink-muted">
                  {weekly.contextNote} — a short check-in for the days just passed.
                </p>
              </header>

              {/* Show chart only when there is meaningful rhythm to display */}
              {persona.tier === 'rich' ? (
                <ActivityChart days={weekly.activityDays} summary={weekly.activitySummary} />
              ) : (
                <section className="card-muted p-5 sm:p-6">
                  <h2 className="text-sm font-semibold text-ink mb-1">A quiet week</h2>
                  <p className="text-sm text-ink-muted leading-relaxed">{weekly.activitySummary}</p>
                </section>
              )}

              {/* Themes Section */}
              {weekly.themes.length > 0 && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 px-1">
                    <div>
                      <h2 className="text-base font-semibold text-ink">Themes you mentioned</h2>
                      <p className="text-xs text-ink-subtle">
                        Tentative summaries from your sample chats—yours to confirm, edit, or hide.
                      </p>
                    </div>
                    {hiddenWeeklyCount > 0 && (
                      <button
                        type="button"
                        onClick={() => restoreAllThemesForIds(weekly.themes.map((t) => t.id))}
                        className="inline-flex items-center gap-1 text-xs font-medium text-sage-600 hover:text-sage-700 transition focus-ring rounded-md"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        Restore {hiddenWeeklyCount} hidden
                      </button>
                    )}
                  </div>

                  {visibleWeeklyThemes.length > 0 ? (
                    <div className="space-y-4">
                      {visibleWeeklyThemes.map((theme) => (
                        <ThemeCard key={theme.id} theme={theme} />
                      ))}
                    </div>
                  ) : (
                    <div className="card-muted p-5 text-center">
                      <p className="text-sm text-ink-muted mb-2">
                        All themes for this week are tucked away.
                      </p>
                      <button
                        type="button"
                        onClick={() => restoreAllThemesForIds(weekly.themes.map((t) => t.id))}
                        className="text-xs font-medium text-sage-600 hover:text-sage-700 underline underline-offset-2 focus-ring rounded-md"
                      >
                        Show them again
                      </button>
                    </div>
                  )}
                </div>
              )}

              <StrategyList strategies={weekly.strategies} />

              <ReflectionPrompt
                noteKey={`weekly-${persona.id}`}
                questions={weekly.reflectionQuestions}
                heading="Optional reflection questions"
              />

              <SuggestedAction action={weekly.suggestedAction} />

              <UsefulnessCheck reportKey={`weekly-${persona.id}`} />
            </div>
          )}

          {/* MONTHLY REPORT */}
          {periodType === 'monthly' && !state.prefs.monthlyEnabled && (
            <div className="card-muted p-6 text-center space-y-3">
              <h2 className="font-serif text-xl text-ink">Monthly reflections are turned off</h2>
              <p className="text-sm text-ink-muted max-w-md mx-auto leading-relaxed">
                You chose to skip monthly digests. You can turn them back on anytime from Settings or right here.
              </p>
              <button
                type="button"
                onClick={() => updatePrefs({ monthlyEnabled: true })}
                className="rounded-full bg-sage-500 hover:bg-sage-600 text-white text-sm font-medium px-5 py-2 transition focus-ring"
              >
                Turn monthly reflections back on
              </button>
            </div>
          )}

          {periodType === 'monthly' && state.prefs.monthlyEnabled && (
            <div className="space-y-6">
              <header className="pt-1 pb-1">
                <p className="text-xs font-medium uppercase tracking-wider text-clay-600 mb-1.5">
                  Monthly digest · {monthly.periodLabel}
                </p>
                <h1 className="font-serif text-3xl sm:text-[34px] text-ink leading-tight mb-2">
                  {monthly.greeting}
                </h1>
                <p className="text-sm text-ink-muted leading-relaxed">
                  {monthly.contextNote} — a wider lens across the month.
                </p>
                <div className="mt-4 rounded-2xl bg-clay-50/75 border border-clay-100 px-4 py-3.5 text-sm text-ink-muted leading-relaxed">
                  {monthly.overview}
                </div>
              </header>

              {monthly.themeCounts.length > 0 && (
                <>
                  {hiddenMonthlyCount > 0 && visibleMonthlyThemes.length > 0 && (
                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={() => restoreAllThemesForIds(monthly.themeCounts.map((t) => t.id))}
                        className="inline-flex items-center gap-1 text-xs font-medium text-sage-600 hover:text-sage-700 transition focus-ring rounded-md"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        Restore {hiddenMonthlyCount} hidden theme{hiddenMonthlyCount > 1 ? 's' : ''}
                      </button>
                    </div>
                  )}
                  {visibleMonthlyThemes.length > 0 ? (
                    <ThemesMonthChart themes={monthly.themeCounts} />
                  ) : (
                    <div className="card-muted p-5 text-center">
                      <p className="text-sm text-ink-muted mb-2">
                        All themes for this month are tucked away.
                      </p>
                      <button
                        type="button"
                        onClick={() => restoreAllThemesForIds(monthly.themeCounts.map((t) => t.id))}
                        className="text-xs font-medium text-sage-600 hover:text-sage-700 underline underline-offset-2 focus-ring rounded-md"
                      >
                        Show them again
                      </button>
                    </div>
                  )}
                </>
              )}

              {/* Comparisons/shifts shown ONLY when sufficient data exists */}
              {persona.tier === 'rich' && monthly.patterns.length > 0 && (
                <PatternsCard patterns={monthly.patterns} />
              )}

              {persona.tier === 'light' && (
                <section className="card-muted p-5 sm:p-6">
                  <h2 className="text-sm font-semibold text-ink mb-1">About monthly comparisons</h2>
                  <p className="text-sm text-ink-muted leading-relaxed">
                    With only a handful of check-ins in November, we intentionally left out trend comparisons rather than creating an artificial story from limited data.
                  </p>
                </section>
              )}

              <StrategyList
                strategies={monthly.strategies}
                title="Strategies you found helpful"
              />

              <ReflectionPrompt
                noteKey={`monthly-${persona.id}`}
                questions={[monthly.reflectionPrompt]}
                heading="Monthly reflection"
              />

              <IntentionsList />

              <UsefulnessCheck reportKey={`monthly-${persona.id}`} />
            </div>
          )}

          {/* Quiet Footer Links */}
          <div className="pt-4 border-t border-sand-300/60 flex flex-wrap items-center justify-between gap-3 text-xs text-ink-subtle">
            <button
              type="button"
              onClick={() => setHowItWorksOpen(true)}
              className="hover:text-sage-700 transition underline underline-offset-4 decoration-sand-400 focus-ring rounded-sm"
            >
              How insights are generated & support resources
            </button>
            <button
              type="button"
              onClick={() => setActiveNav('preferences')}
              className="hover:text-sage-700 transition underline underline-offset-4 decoration-sand-400 focus-ring rounded-sm"
            >
              Delivery & privacy settings
            </button>
          </div>
        </>
      )}
    </div>
  );
}
