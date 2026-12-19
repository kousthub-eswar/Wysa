# Wysa — Weekly & Monthly Reflection Reports

A calm, frontend-only product prototype exploring how weekly and monthly reflection reports can help mental wellbeing chatbot users notice themes, helpful moments, and small patterns over time—without turning wellbeing into an analytics dashboard.

> **Disclaimer:** This prototype uses **fictional sample data only** stored locally in your browser (`localStorage`). There is no backend, authentication, or live AI model connected.

---

## Product Principles

1. **Wellbeing over engagement** — No streaks, usage scores, completion bars, or guilt-based reminders.
2. **Warm, non-judgmental tone** — Everyday language rather than clinical labels or red/green performance indicators.
3. **Never diagnose or score** — No mental health ratings, mood indices, or sentiment percentages.
4. **AI interpretations ≠ facts** — Inferred themes use tentative phrasing and pair with evidence explanations plus user edit/hide controls.
5. **User control & privacy** — Quiet, private-by-default notification previews, easy cadence toggles, and one-click pause/opt-out.
6. **Honest adaptation to sparse data** — Never invents patterns or trend comparisons when chat history is limited.

---

## Key Features

- **First-time introduction** — Brief, dismissible note explaining the distinct purpose of **Weekly** vs. **Monthly** reports, that everything is optional, and how to try the fictional sample profiles.
- **Adaptive fictional personas** — Switch effortlessly between:
  - **Maya (Regular)** — 4–5 check-ins/week; full rhythm chart, themes, and tentative monthly shifts.
  - **Arjun (Occasional)** — 1–2 check-ins/week; simplified summary with no forced trend comparisons.
  - **Sam (Minimal history)** — 1 check-in; calm blank state with zero invented themes or charts.
- **Weekly report (*Weekly pause*)** — Check-in rhythm chart (Recharts), themes discussed, helpful moments/strategies with bookmarking, optional reflection questions, one small optional idea, and an optional usefulness rating.
- **Monthly report (*Monthly digest*)** — Topic-mention horizontal bar chart (Recharts), tentative cross-month observations (shown only when sufficient history exists), helpful strategies, monthly reflection space, editable optional intentions, and an optional usefulness rating.
- **Insight transparency & feedback** — Every inferred theme and monthly observation supports:
  - **Why am I seeing this?** (safe fictional sample evidence)
  - **This feels right**
  - **Not quite accurate** (inline wording correction)
  - **Hide this insight** (with **Undo** toast and **Restore hidden** recovery)
- **Delivery & privacy settings** — Weekly/monthly toggles, preferred delivery day/time, optional reminder toggle (off by default) with a live private lock-screen preview showing no sensitive details, one-click **Pause / Resume**, and **How it works** transparency & support resources modal.
- **Archive & Product Notes** — Past report snapshots shelf and a dedicated **Product Rationale & Success Metrics** page explaining how to evaluate reports beyond report opens alone.
- **Local persistence** — Edits, feedback, notes, intentions, usefulness ratings, and preferences persist in `localStorage`, with a **Reset demo data** control in the footer/settings.

---

## Tech Stack

- **React 18** + **Vite 6**
- **Tailwind CSS 3**
- **Recharts** (calm, rounded, non-clinical data visualisations)
- **Lucide React** (icons)

---

## Running Locally

```bash
npm install
npm run dev
```

Open the local URL shown by Vite (typically `http://localhost:5173`).

To create a production build:

```bash
npm run build
npm run preview
```

---

## Project Structure

```text
src/
├── data/
│   ├── copy.js                  # UI copy, intro, transparency, privacy & metrics rationale
│   └── personas.js              # 3 fictional demo profiles (Maya, Arjun, Sam)
├── state/
│   └── useReflectionStore.js    # React context + localStorage persistence
├── components/
│   ├── common/                  # Modal, Toast (with Undo)
│   ├── layout/                  # AppShell (responsive header/bottom nav + footer)
│   ├── reports/                 # FirstTimeIntro, ActivityChart, ThemeCard, ThemesMonthChart,
│   │                            # PatternsCard, StrategyList, ReflectionPrompt,
│   │                            # SuggestedAction, IntentionsList, UsefulnessCheck
│   └── trust/                   # HowInsightsWorkModal
└── pages/
    ├── ReflectionHub.jsx        # Weekly & Monthly adaptive report view
    ├── ArchivePage.jsx          # Past reports shelf
    ├── PreferencesPage.jsx      # Delivery, quiet previews, privacy & pause/resume
    └── ProductMetricsPage.jsx   # PM assignment rationale & success metrics
```

---

## Quality Assurance

Verified against the production build (`vite preview`) using headless Google Chrome across Desktop (`1440×900`) and Mobile (`390×844`):

- **30 / 30 automated checks passed** — first-time intro, all 3 personas, Weekly/Monthly switching, sparse-data honesty, insight transparency/feedback/edit/hide/undo/restore, `localStorage` persistence (including usefulness rating), preferences/pause/resume, Archive, Product Notes, Escape-key modal close, WCAG AA text contrast (`>= 4.5:1`), no horizontal overflow, and **0 console / page errors**.

---

## Known Limitations

- Frontend-only prototype using fictional data stored in `localStorage` (no backend, authentication, or live AI).
- Non-blocking Vite bundle size warning (~`612 kB` minified / ~`174 kB` gzipped) due to Recharts.
- Screen-reader traversal (NVDA/VoiceOver) and physical mobile touch testing are left as manual checks.
