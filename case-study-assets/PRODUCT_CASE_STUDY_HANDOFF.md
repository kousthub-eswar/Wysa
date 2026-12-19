# Wysa Weekly & Monthly Reflection Reports — Product Case Study Handoff

**Live prototype:** https://wysa-eta.vercel.app  
**Repository:** https://github.com/kousthub-eswar/Wysa  
**Prepared for:** Wysa Product & Insights Internship Application  
**Data notice:** Fictional sample data only (`localStorage`). No backend, authentication, or live AI model is connected.

---

## 1. Project Overview

- **Product name:** Wysa — Weekly & Monthly Reflection Reports (*Reflection Space*)
- **What the feature does:** Transforms past mental wellbeing chatbot check-ins into calm, optional weekly and monthly reflection digests that help users notice recurring themes, helpful moments, and small strategies over time.
- **Problem being addressed:** Mental wellbeing conversations often feel ephemeral—users share meaningful thoughts in the moment, then lose track of what came up, what helped, or how their focus shifted across weeks. Traditional "recap" or dashboard interfaces risk making wellbeing feel graded, clinical, or guilt-inducing.
- **Target users:** Both **regular users** (multiple check-ins per week) and **occasional / returning users** (infrequent or first-time check-ins), adapting report depth honestly to the amount of available conversation history.
- **My role and contributions:** Defined the problem statement, product principles, requirements, user flows, three-persona adaptive model, ethical/privacy constraints, and validation criteria; directed implementation and iterative QA refinement using Google Antigravity as an AI-assisted development tool.

---

## 2. Problem Definition

People who chat with a wellbeing companion like Wysa frequently share fragmented reflections across busy days:

- **Hard to spot themes in the moment:** Individual conversations focus on whatever is urgent today, making recurring threads (like late-evening work fatigue or small habits that actually help) easy to overlook.
- **Easy to forget what helped:** Useful coping ideas mentioned in passing rarely resurface when users need them later.
- **Risk of over-quantification:** Standard analytics dashboards (mood scores, streaks, red/green trends, usage volume targets) can trigger guilt, anxiety, or performative engagement—undermining user wellbeing.
- **Trust & accuracy gaps:** When automated summaries state interpretations as facts or invent patterns from minimal history, users lose trust quickly.

---

## 3. Product Solution

The prototype introduces two distinct, complementary reflection formats inside a calm editorial interface (`Reflection Space`):

- **Weekly Report (*Weekly pause*):**
  - Framed with sage accents as *"a short check-in for the days just passed."*
  - Includes a gentle Recharts check-in rhythm chart (no y-axis scores; quiet days styled as soft resting pebbles—never failures), themes mentioned, helpful moments & strategies with bookmarking, optional reflection questions saved locally, one small optional suggested idea, and an optional usefulness rating.
- **Monthly Report (*Monthly digest*):**
  - Framed with warmer clay accents and a soft overview callout as *"a wider lens across the month."*
  - Includes a neutral Recharts topic-mention horizontal bar chart, tentative cross-month observations (*shown only when sufficient history exists*), strategies that helped, a monthly reflection space, editable optional intentions (not KPIs or deadlines), and an optional usefulness rating.
- **Adaptive reporting based on user activity:** Report layout, charts, and comparisons scale down gracefully—and honestly—when chat history is light or sparse.
- **Personalised reflection prompts:** Open-ended, completely skippable prompts with inline textareas saved locally in the browser.
- **Suggested actions & intentions:** Weekly offers *one* small, low-effort optional idea (`Sounds gentle enough` / `Not for me right now`); Monthly offers a lightweight editable list of gentle intentions (add/remove/skip anytime).

---

## 4. Three Persona Experiences

A subtle, discoverable `Sample profile (fictional data)` pill switcher sits near the top of the Reflections view on both desktop and mobile so reviewers can test adaptive behaviour immediately:

| Persona | Profile Tier | Sample Activity | Weekly Adaptation | Monthly Adaptation |
| :--- | :--- | :--- | :--- | :--- |
| **Maya** | Regular (`rich`) | 5 check-ins/week; 16/month | Full rhythm chart, 3 themes with evidence, 3 strategies, 2 reflection questions, 1 optional idea | 4-theme horizontal bar chart, 2 tentative cross-month observations, 3 strategies, monthly reflection, 2 editable intentions |
| **Arjun** | Occasional (`light`) | 2 check-ins/week; 4/month | Omits rhythm chart; shows calm *"A quiet week"* card, 2 light themes, 1 strategy, 1 prompt | 2-theme bar chart; **intentionally omits trend comparisons** and explains why rather than forcing a narrative |
| **Sam** | Minimal history (`minimal`) | 1 check-in so far; no monthly history | Calm blank/welcome guidance, **zero fabricated themes or charts**, 1 gentle open prompt | *"A calm blank page for November"*—no chart, no themes, no patterns, optional single-word note |

**How unsupported insights are avoided:**
- `ActivityChart` renders only when `persona.tier === 'rich'`.
- `PatternsCard` (cross-month observations) renders only when `persona.tier === 'rich'` and patterns exist.
- For `light` profiles, an explicit note explains why monthly trend comparisons are withheld.
- For `minimal` profiles, theme and chart sections do not render at all.

---

## 5. Key Product Decisions

1. **Wellbeing-first design:** Soft neutral stone background (`#F8F7F4`), restrained sage/clay/dusk palette, readable `DM Sans` + `Newsreader` typography, generous whitespace, and WCAG AA+ verified text contrast (`>= 4.5:1` on checked visible text).
2. **No mood scores or streaks:** Zero numeric mental health indices, zero positive/negative sentiment ratios, zero streak counters, and zero *"You missed X days"* messaging.
3. **Privacy-conscious notifications:** Optional reminder notifications are **off by default** and include a live private lock-screen preview (`"Wysa · Your weekly reflection is ready whenever you have a quiet minute."`) that never reveals themes, mood words, or chat snippets.
4. **Explainable insights:** Every inferred theme (weekly & monthly) and monthly observation includes a **"Why am I seeing this?"** toggle displaying safe fictional sample evidence.
5. **User correction & dismissal controls:** Every inferred insight provides **"This feels right"**, **"Not quite accurate"** (inline wording edit), and **"Hide this insight"** (with **Undo** toast and **Restore hidden** / empty-state recovery).
6. **Optional reflection & actions:** Writing boxes, bookmarking, suggested actions, intentions, and usefulness ratings are all optional and skippable.
7. **Honest sparse-data handling:** Light and minimal histories explicitly acknowledge silence instead of fabricating insights or artificial progress stories.

---

## 6. Features Implemented (Verified in Source Code)

- **First-time onboarding (`FirstTimeIntro.jsx`):** Dismissible intro contrasting Weekly vs. Monthly reports, stating optionality, and referencing the fictional sample profiles. Can be replayed from **Settings**.
- **Weekly & Monthly adaptive reports (`ReflectionHub.jsx`):** Segmented `role="tablist"` switcher, sage vs. clay purpose framing, Recharts visualisations (`ActivityChart.jsx`, `ThemesMonthChart.jsx`), `ThemeCard.jsx`, `PatternsCard.jsx`, `StrategyList.jsx`, `ReflectionPrompt.jsx`, `SuggestedAction.jsx`, `IntentionsList.jsx`, and `UsefulnessCheck.jsx`.
- **Report usefulness rating (`UsefulnessCheck.jsx`):** Optional `"Very useful"`, `"Somewhat useful"`, or `"Not useful"` pill buttons persisted locally per persona and report period.
- **Insight transparency & feedback (`ThemeCard.jsx`, `ThemesMonthChart.jsx`, `PatternsCard.jsx`):** `"Why am I seeing this?"`, `"This feels right"`, `"Not quite accurate"` inline edit, `"Hide this insight"`, Undo toast (`Toast.jsx`), and Restore hidden controls.
- **Archive (`ArchivePage.jsx`):** Quiet shelf linking to the latest Weekly and Monthly reports plus illustrative earlier snapshots per persona (empty honest state for Sam).
- **Preferences / Delivery & Privacy (`PreferencesPage.jsx`):** Weekly/monthly toggles, preferred day/time dropdowns (shown when weekly is enabled), optional notification switch (off by default) with live private lock-screen preview, replay intro link, **How it works** link, and one-click **Pause / Resume** all reports. Disabling Weekly or Monthly reflects calmly in `ReflectionHub.jsx` with a one-click re-enable button.
- **Transparency & safety modal (`HowInsightsWorkModal.jsx`):** Plain-English breakdown of fictional-data prototype scope, insight limitations, privacy approach, optionality, medical disclaimer, and non-alarmist support resources; closes via `Escape` or Close button.
- **Product Notes / Success Metrics (`ProductMetricsPage.jsx`):** Dedicated PM rationale page documenting proposed evaluation metrics and guardrails.
- **Local persistence (`useReflectionStore.js`):** React Context storing active persona, intro dismissal, insight feedback, renamed/dismissed themes, saved strategies, action choices, reflection notes, intentions, usefulness ratings, and preferences under `localStorage` key `wysa_reflection_prototype_v1`, with a **Reset demo data** button.

---

## 7. Success Metrics (Proposed — Not Yet Measured)

These are **proposed product metrics** for a real-world launch; **no live user data or A/B test results exist** for this prototype:

| Metric | Purpose | Proposed Measurement | Key Guardrail |
| :--- | :--- | :--- | :--- |
| **Report usefulness ratings** | Captures whether summaries feel helpful and grounding | Optional 1-tap check (`Very useful`, `Somewhat useful`, `Not useful`) | Watch for low ratings on light-history reports |
| **Meaningful reflection interactions** | Distinguishes genuine reflection from passive opens | Opt-in saves, notes, intentions, or small-action choices | Never use completion bars to force interactions |
| **Voluntary repeat usage** | Tracks sustained trust without streak pressure | Cohort return across 4+ weeks (segmented by regular vs. occasional) | Do not misread infrequent monthly users as churn |
| **Insight correction & dismissal rates** | Signals summary accuracy and emotional safety | Ratio of `"This feels right"` vs. edits vs. `"Hide this insight"` | High dismissal spikes signal over-eager pattern matching |
| **Notification opt-outs & pauses** | Measures fatigue or intrusiveness | Disables, pauses, and weekly → monthly cadence changes | Treat opt-outs as healthy control signals, not failures |
| **Qualitative user feedback** | Captures nuance in tone, safety, and resonance | Voluntary interviews, feedback notes, usability sessions | Watch for clinical, judgmental, or sensitive wording |

We explicitly **do not optimise for report opens alone**.

---

## 8. Testing and Validation

Automated QA was performed against the production build (`vite preview`) in headless Google Chrome across Desktop (`1440×900`) and Mobile (`390×844`) viewports:

- **Final QA result:** **30 / 30 automated browser checks passed** (**0** console errors, **0** page errors, **0** warnings).
- **Verified areas:**
  - First-time intro display, dismissal, and reload persistence.
  - Weekly and Monthly report switching (`role="tablist"`).
  - All three personas (**Maya**, **Arjun**, **Sam**) and honest sparse-data states (no invented themes/charts).
  - Insight transparency (`"Why am I seeing this?"`), `"This feels right"`, inline wording correction, hide, Undo toast, restore hidden, and all-hidden recovery.
  - `localStorage` persistence after full page reload (intro dismissal, edited theme title, reflection note, and usefulness rating).
  - Delivery preferences, notification toggle, pause/resume, and disabling weekly cadence reflecting calmly in the Reflections Hub.
  - Archive page, Product Notes page, and `How it works` modal open + `Escape` close.
  - Responsive layout check (`scrollWidth <= clientWidth` on desktop & `390px` mobile).
  - Programmatic WCAG AA contrast audit on visible DOM text (`>= 4.5:1`).

**Not performed:** Real-user usability testing, A/B testing, clinical validation, or manual screen-reader traversal (NVDA/VoiceOver).

---

## 9. Technology Stack (Verified in `package.json`)

- **React** `^18.3.1` & **React DOM** `^18.3.1`
- **Vite** `^6.4.6` (with `@vitejs/plugin-react` `^4.3.4`)
- **Tailwind CSS** `^3.4.17` (with `postcss` & `autoprefixer`)
- **Recharts** `^2.15.0` (weekly check-in rhythm bars & monthly horizontal theme bars)
- **Lucide React** `^0.468.0` (UI icons)
- **Browser `localStorage`** (local prototype state persistence)
- **Hosting:** Deployed on Vercel (`https://wysa-eta.vercel.app`) from GitHub (`https://github.com/kousthub-eswar/Wysa`)

---

## 10. Limitations

- **Fictional sample data only:** Conversations, themes, and archive entries are hardcoded fictional fixtures in `src/data/personas.js`.
- **No backend or authentication:** There is no server, database, or user account system.
- **No live AI insight generation:** Insights are static fictional summaries; no LLM/NLP pipeline runs.
- **Unused preference field detail:** `prefs.monthlyTiming` (`'1st of the month'`) is stored in `useReflectionStore.js` defaults, though the Settings UI currently exposes a toggle for Monthly reports without a separate timing dropdown.
- **Archive snapshot entries are placeholders:** Earlier snapshot items under *"Earlier snapshots"* in `ArchivePage.jsx` are illustrative list rows rather than clickable historical full reports.
- **Bundle size warning:** Vite emits a non-blocking warning that the minified JS bundle (~`612 kB`, ~`174 kB` gzipped) exceeds `500 kB` due to Recharts.
- **Manual accessibility checks remaining:** Screen-reader traversal (NVDA/VoiceOver), real-device touch/keyboard checks, and Recharts SVG `<text>` contrast were not covered by the automated script.

---

## 11. My Contribution and AI Tool Usage

I defined the product problem, target users, wellbeing-first principles, core requirements, user flows, three-persona adaptive reporting behaviour, privacy and safety guardrails, success metric framework, and QA validation criteria.

I used **Google Antigravity** as an AI-assisted development tool to scaffold the React prototype, implement and refine UI components, run automated headless Chrome QA checks, package documentation, and deploy updates. I do not claim to have manually hand-coded every component independently.

---

## 12. Future Improvements

1. **User research & tone testing:** Run moderated usability sessions with both regular and occasional wellbeing chatbot users to test emotional safety, phrasing comfort, and whether weekly vs. monthly feels genuinely useful.
2. **Insight quality evaluation:** Design a human-in-the-loop rubric (faithfulness, non-clinical tone, privacy safety, over-interpretation rate) before ever connecting live NLP/LLM summarisation.
3. **Production backend & encryption:** Add authenticated storage, strict data retention/deletion controls, and audit logging.
4. **Privacy & notification evaluation:** Validate lock-screen privacy across iOS/Android OS variations and test quiet delivery timing defaults.
5. **Controlled experiments:** Run small opt-in experiments comparing report formats and sparse-data copy—evaluating against usefulness ratings, correction/dismissal rates, and pause/opt-out health rather than open rates alone.
6. **Code splitting & accessibility polish:** Lazy-load Recharts to reduce initial bundle size, add clickable historical archive reports, and conduct NVDA/VoiceOver screen-reader audits.
