import React from 'react';
import { BookOpen, Clock, Settings2, Compass, Info, RotateCcw } from 'lucide-react';
import { useReflectionStore } from '../../state/useReflectionStore';

const NAV_ITEMS = [
  { id: 'reports', label: 'Reflections', icon: BookOpen },
  { id: 'archive', label: 'Archive', icon: Clock },
  { id: 'preferences', label: 'Settings', icon: Settings2 },
  { id: 'metrics', label: 'Product Notes', icon: Compass },
];

export function AppShell({ children }) {
  const {
    activeNav,
    setActiveNav,
    setHowItWorksOpen,
    resetDemo,
  } = useReflectionStore();

  return (
    <div className="min-h-screen flex flex-col bg-sand-100 text-ink">
      {/* Subtle Top Header */}
      <header className="sticky top-0 z-30 bg-sand-100/90 backdrop-blur-md border-b border-sand-300/60">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => setActiveNav('reports')}
            className="flex items-center gap-2.5 text-left focus-ring rounded-xl"
          >
            <span className="w-8 h-8 rounded-full bg-sage-500/15 text-sage-700 flex items-center justify-center font-serif text-lg">
              w
            </span>
            <div className="leading-tight">
              <span className="block text-sm font-semibold tracking-tight text-ink">Wysa</span>
              <span className="block text-[11px] text-ink-subtle">Reflection Space</span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1 bg-sand-200/70 p-1 rounded-full border border-sand-300/50">
            {NAV_ITEMS.map(({ id, label }) => {
              const active = activeNav === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setActiveNav(id)}
                  className={`px-4 py-1.5 rounded-full text-sm transition focus-ring ${
                    active
                      ? 'bg-white text-ink font-medium shadow-soft'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </nav>

          {/* Trust Link */}
          <button
            type="button"
            onClick={() => setHowItWorksOpen(true)}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-ink-muted hover:text-sage-700 transition focus-ring rounded-full px-3 py-1.5 hover:bg-sand-200/70"
          >
            <Info className="w-4 h-4" />
            <span className="hidden sm:inline">How it works</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-3xl mx-auto px-4 sm:px-6 pt-6 pb-28 md:pb-14">
        {children}
      </main>

      {/* Discreet Prototype Footer */}
      <footer className="hidden md:block border-t border-sand-300/60 bg-sand-50/70">
        <div className="max-w-5xl mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-4 text-xs text-ink-subtle">
          <span>Wysa Reflection Reports · Fictional-data prototype (no live AI or backend)</span>
          <button
            type="button"
            onClick={resetDemo}
            className="inline-flex items-center gap-1 text-ink-muted hover:text-ink transition focus-ring rounded-md px-1.5 py-0.5"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset demo data
          </button>
        </div>
      </footer>

      {/* Mobile Bottom Tab Bar */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-sand-300/70 px-2 pb-[env(safe-area-inset-bottom)]"
      >
        <div className="grid grid-cols-4 h-16">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
            const active = activeNav === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setActiveNav(id)}
                className={`flex flex-col items-center justify-center gap-1 text-[11px] transition focus-ring ${
                  active ? 'text-sage-600 font-medium' : 'text-ink-subtle'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{label === 'Product Notes' ? 'Notes' : label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
