import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { PERSONAS } from '../data/personas';

const STORAGE_KEY = 'wysa_reflection_prototype_v1';

const DEFAULT_PREFS = {
  weeklyEnabled: true,
  weeklyDay: 'Sunday',
  weeklyTime: 'Evening (7:00 PM)',
  monthlyEnabled: true,
  monthlyTiming: '1st of the month',
  notificationsEnabled: false,
  quietPreviews: true,
  paused: false,
};

function createInitialState() {
  return {
    personaId: 'regular',
    introDismissed: false,
    dismissedThemes: {}, // { [themeId]: true }
    insightFeedback: {}, // { [themeId]: 'right' | 'corrected' }
    renamedThemes: {},   // { [themeId]: "custom title" }
    savedStrategies: {}, // { [strategyId]: true }
    actionChoices: {},   // { [actionId]: 'accepted' | 'skipped' }
    notes: {},           // { [key]: "text" }
    usefulnessRatings: {}, // { [reportKey]: 'very' | 'somewhat' | 'not' }
    intentions: {
      regular: [...PERSONAS.regular.monthly.defaultIntentions],
      occasional: [...PERSONAS.occasional.monthly.defaultIntentions],
      minimal: [...PERSONAS.minimal.monthly.defaultIntentions],
    },
    prefs: { ...DEFAULT_PREFS },
  };
}

function loadState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw);
    return {
      ...createInitialState(),
      ...parsed,
      prefs: { ...DEFAULT_PREFS, ...(parsed.prefs || {}) },
    };
  } catch {
    return createInitialState();
  }
}

const ReflectionContext = createContext(null);

export function ReflectionProvider({ children }) {
  const [state, setState] = useState(loadState);
  const [activeNav, setActiveNav] = useState('reports'); // 'reports' | 'archive' | 'preferences'
  const [periodType, setPeriodType] = useState('weekly'); // 'weekly' | 'monthly'
  const [howItWorksOpen, setHowItWorksOpen] = useState(false);
  const [toast, setToast] = useState(null); // { message, undoFn? }

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in prototype
    }
  }, [state]);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(null), 4800);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const persona = PERSONAS[state.personaId] || PERSONAS.regular;

  const actions = useMemo(
    () => ({
      setPersonaId: (personaId) => {
        setState((prev) => ({ ...prev, personaId }));
        setToast({ message: `Viewing ${PERSONAS[personaId].name}’s fictional profile.` });
      },
      dismissTheme: (themeId, themeTitle) => {
        setState((prev) => ({
          ...prev,
          dismissedThemes: { ...prev.dismissedThemes, [themeId]: true },
        }));
        setToast({
          message: `Tucked away “${themeTitle}”.`,
          undoFn: () =>
            setState((prev) => {
              const next = { ...prev.dismissedThemes };
              delete next[themeId];
              return { ...prev, dismissedThemes: next };
            }),
        });
      },
      restoreTheme: (themeId) => {
        setState((prev) => {
          const next = { ...prev.dismissedThemes };
          delete next[themeId];
          return { ...prev, dismissedThemes: next };
        });
      },
      restoreAllThemesForIds: (themeIds) => {
        setState((prev) => {
          const next = { ...prev.dismissedThemes };
          themeIds.forEach((id) => delete next[id]);
          return { ...prev, dismissedThemes: next };
        });
        setToast({ message: 'Restored hidden themes for this report.' });
      },
      dismissIntro: () => {
        setState((prev) => ({ ...prev, introDismissed: true }));
      },
      showIntroAgain: () => {
        setState((prev) => ({ ...prev, introDismissed: false }));
      },
      markInsightRight: (themeId) => {
        setState((prev) => {
          const isAlready = prev.insightFeedback[themeId] === 'right';
          const next = { ...prev.insightFeedback };
          if (isAlready) delete next[themeId];
          else next[themeId] = 'right';
          return { ...prev, insightFeedback: next };
        });
        setToast({ message: 'Thanks for letting us know this felt right.' });
      },
      renameTheme: (themeId, newTitle) => {
        const trimmed = newTitle.trim();
        if (!trimmed) return;
        setState((prev) => ({
          ...prev,
          renamedThemes: { ...prev.renamedThemes, [themeId]: trimmed },
          insightFeedback: { ...prev.insightFeedback, [themeId]: 'corrected' },
        }));
        setToast({ message: 'Updated wording to fit you better.' });
      },
      toggleSaveStrategy: (strategyId, label) => {
        setState((prev) => {
          const wasSaved = Boolean(prev.savedStrategies[strategyId]);
          const next = { ...prev.savedStrategies };
          if (wasSaved) delete next[strategyId];
          else next[strategyId] = true;
          setToast({ message: wasSaved ? `Removed “${label}” from saved.` : `Saved “${label}” for later.` });
          return { ...prev, savedStrategies: next };
        });
      },
      setActionChoice: (actionId, choice) => {
        setState((prev) => ({
          ...prev,
          actionChoices: { ...prev.actionChoices, [actionId]: choice },
        }));
      },
      setNote: (key, value) => {
        setState((prev) => ({
          ...prev,
          notes: { ...prev.notes, [key]: value },
        }));
      },
      setUsefulnessRating: (reportKey, rating) => {
        setState((prev) => {
          const next = { ...prev.usefulnessRatings };
          if (next[reportKey] === rating) delete next[reportKey];
          else next[reportKey] = rating;
          return { ...prev, usefulnessRatings: next };
        });
      },
      addIntention: (text) => {
        const trimmed = text.trim();
        if (!trimmed) return;
        setState((prev) => {
          const current = prev.intentions[prev.personaId] || [];
          return {
            ...prev,
            intentions: {
              ...prev.intentions,
              [prev.personaId]: [...current, trimmed],
            },
          };
        });
      },
      removeIntention: (index) => {
        setState((prev) => {
          const current = prev.intentions[prev.personaId] || [];
          return {
            ...prev,
            intentions: {
              ...prev.intentions,
              [prev.personaId]: current.filter((_, idx) => idx !== index),
            },
          };
        });
      },
      updatePrefs: (patch) => {
        setState((prev) => ({
          ...prev,
          prefs: { ...prev.prefs, ...patch },
        }));
      },
      resetDemo: () => {
        const fresh = createInitialState();
        setState(fresh);
        setToast({ message: 'Demo data reset to its starting state.' });
      },
    }),
    []
  );

  const value = {
    state,
    persona,
    activeNav,
    setActiveNav,
    periodType,
    setPeriodType,
    howItWorksOpen,
    setHowItWorksOpen,
    toast,
    setToast,
    ...actions,
  };

  return React.createElement(ReflectionContext.Provider, { value }, children);
}

export function useReflectionStore() {
  const ctx = useContext(ReflectionContext);
  if (!ctx) throw new Error('useReflectionStore must be used within ReflectionProvider');
  return ctx;
}
