export const TRUST_COPY = {
  modalTitle: 'How your reflections are put together',
  intro:
    'These reflections are gentle summaries drawn only from what you chose to share in your conversations—nothing more. This prototype uses fictional sample data to show how the experience behaves.',
  pillars: [
    {
      title: 'Fictional-data prototype',
      body: 'No live AI model, backend server, or authentication is connected. All three sample profiles (Maya, Arjun, and Sam) are completely fictional, and your notes or feedback stay only in your browser’s local storage.',
    },
    {
      title: 'Insight limitations',
      body: 'Automated summaries can miss tone, humour, or events outside chat. Every theme and pattern is a tentative suggestion—never a clinical diagnosis, mood score, or statement of fact—and you can edit or hide any of them.',
    },
    {
      title: 'Privacy approach',
      body: 'Nothing you type here leaves your device. In a live product, reflections would stay inside your private space, reminders would remain off by default, and lock-screen previews would never show sensitive themes or chat text.',
    },
    {
      title: 'Always optional',
      body: 'Skipping a week, writing nothing, or pausing reports completely is always okay. There are no streaks to keep and nothing to catch up on.',
    },
  ],
  disclaimer:
    'Reflection reports are for personal curiosity and gentle check-ins. They are not medical advice, therapy, or a crisis service.',
};

export const NOTIFICATION_PREVIEW = {
  weeklyTitle: 'Wysa',
  weeklyBody: 'Your weekly reflection is ready whenever you have a quiet minute.',
  weeklySubtle: 'No themes or conversation details are shown in notifications.',
  monthlyTitle: 'Wysa',
  monthlyBody: 'Your monthly reflection is quietly waiting for you in the app.',
  monthlySubtle: 'Open only when you feel like it.',
};

export const SUPPORT_NOTE = {
  title: 'Looking for someone to talk to?',
  body: 'Reflections are meant to be gentle, not heavy. If you ever need extra support beyond self-reflection, reaching out to a trusted person, a qualified professional, or a local support line can help.',
  resources: [
    { label: 'Find a local helpline', detail: 'findahelpline.com (global directory)' },
    { label: 'Emergency support', detail: 'Contact your local emergency services anytime' },
  ],
};

export const INTRO_COPY = {
  eyebrow: 'Welcome · First-time note',
  title: 'A quiet space to look back—only if it helps',
  body: 'Reflection reports gently gather themes and helpful moments from your conversations so you don’t have to hold everything in your head. Use whichever view feels useful:',
  cadences: [
    {
      label: 'Weekly',
      text: 'A short, grounding look back at the past few days with one small optional idea.',
    },
    {
      label: 'Monthly',
      text: 'A wider lens over recurring threads, strategies that helped, and gentle intentions ahead.',
    },
  ],
  bullets: [
    'Optional to read, optional to write in, and easy to pause anytime—no streaks or scores.',
    'Every inferred theme includes a “Why am I seeing this?” note you can confirm, edit, or hide.',
    'Fictional sample prototype: try Maya (Regular), Arjun (Occasional), or Sam (Minimal) below.',
  ],
  cta: 'Got it, show my reflection',
};

export const PRODUCT_METRICS_COPY = {
  title: 'Product Rationale & Success Metrics',
  subtitle: 'How we would evaluate reflection reports without optimising for opens or engagement volume alone.',
  principleNote:
    'Opening a report out of curiosity—or feeling guilty into checking a notification—is not wellbeing value. We treat opens as a weak secondary signal and anchor evaluation on usefulness, accuracy, agency, and user comfort.',
  metrics: [
    {
      name: 'Report usefulness ratings',
      why: 'Measures whether users actually found the reflection helpful, warm, or grounding—not just whether they viewed it.',
      how: 'Lightweight, optional 1-tap check at the end of a report (“Did this feel helpful?”) rather than intrusive pop-ups.',
      watchFor: 'High “Not helpful” ratings on light-history reports suggest we need simpler, quieter summaries.',
    },
    {
      name: 'Meaningful reflection interactions',
      why: 'Distinguishes genuine reflection from passive scrolling.',
      how: 'Tracks opt-in actions such as saving a helpful strategy, adding an intention, jotting a note, or choosing a small action.',
      watchFor: 'Never force these actions or use completion bars to push the rate upward.',
    },
    {
      name: 'Repeat report usage (voluntary)',
      why: 'Shows whether people continue to trust and return to reports across weeks and months without streak pressure.',
      how: 'Cohort return rate for users who keep reports enabled across 4+ weeks (segmented by regular vs. occasional chatters).',
      watchFor: 'Pair with opt-out and usefulness data so low-frequency users who check in once a month aren’t misread as “churn.”',
    },
    {
      name: 'Insight correction & dismissal rates',
      why: 'Acts as a direct signal of summary accuracy, tone safety, and perceived trust.',
      how: 'Ratio of “This feels right” vs. “Not quite accurate” (with edits) and “Hide this insight” actions.',
      watchFor: 'A healthy level of edits shows users feel safe correcting the AI; high dismissal spikes point to over-eager pattern matching.',
    },
    {
      name: 'Notification opt-outs & pauses',
      why: 'Protects users from fatigue, intrusiveness, or emotional overload.',
      how: 'Monitors reminder disables, “Pause reports” selections, and cadence changes from weekly to monthly.',
      watchFor: 'We treat opt-outs as a healthy control signal, never something to obscure with dark patterns.',
    },
    {
      name: 'Qualitative user feedback',
      why: 'Captures nuance that quantitative signals miss—like tone, safety, and emotional resonance.',
      how: 'Periodic voluntary interviews, open-text feedback on inaccurate themes, and usability testing with both regular and occasional users.',
      watchFor: 'Listen especially for any phrases that feel clinical, judgmental, or unexpectedly sensitive.',
    },
  ],
};
