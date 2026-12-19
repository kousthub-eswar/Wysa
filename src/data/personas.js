export const PERSONAS = {
  regular: {
    id: 'regular',
    name: 'Maya',
    badge: 'Regular',
    shortDesc: '4–5 check-ins a week',
    tier: 'rich',
    weekly: {
      id: 'w-maya-dec-13',
      periodLabel: 'Dec 7 – Dec 13',
      greeting: 'A gentle look back at your week, Maya',
      contextNote: 'Drawn from 5 short check-ins and 1 evening note',
      activitySummary: 'You stopped by across a few days this week—some quick check-ins, some longer moments to breathe.',
      activityDays: [
        { day: 'Mon', chats: 1, reflections: 0, note: 'Quick morning pause before work' },
        { day: 'Tue', chats: 1, reflections: 0, note: 'Checked in about an upcoming call' },
        { day: 'Wed', chats: 0, reflections: 0, note: 'Quiet day' },
        { day: 'Thu', chats: 1, reflections: 1, note: 'Talked through evening tiredness' },
        { day: 'Fri', chats: 1, reflections: 0, note: 'Short wind-down check-in' },
        { day: 'Sat', chats: 0, reflections: 0, note: 'Quiet day' },
        { day: 'Sun', chats: 1, reflections: 0, note: 'Reset note for the week ahead' },
      ],
      themes: [
        {
          id: 't-work-boundaries',
          title: 'Work boundary fatigue',
          summary:
            'It sounded like late-afternoon messages were lingering past the end of your workday, leaving less room to unwind.',
          mentions: 'Mentioned across 3 chats',
          tone: 'sage',
          why: 'You brought up checking messages after 6 PM on Monday, Tuesday, and Friday, and described wanting a clearer off-switch.',
          snippet: '"I closed my laptop, then ended up answering one more ping from the couch."',
        },
        {
          id: 't-small-rest',
          title: 'Making space for quiet pauses',
          summary:
            'A few times this week, you seemed to notice relief when you stepped away from screens—even for ten minutes.',
          mentions: 'Mentioned across 2 chats',
          tone: 'clay',
          why: 'You mentioned stepping outside on Thursday afternoon and making tea before bed on Sunday.',
          snippet: '"Ten minutes with no podcast actually helped my shoulders drop."',
        },
        {
          id: 't-friend-catchup',
          title: 'Connection with a friend',
          summary:
            'You sounded glad to have stayed in touch with an old friend, even when your energy felt low.',
          mentions: 'Mentioned once',
          tone: 'dusk',
          why: 'You noted feeling lighter after a voice note exchange on Friday evening.',
          snippet: '"Sending a short voice note felt way easier than typing out everything."',
        },
      ],
      strategies: [
        {
          id: 's-walk',
          title: 'Short walk after lunch',
          context: 'You noticed it helped clear the afternoon fog on Thursday.',
          count: 'Mentioned twice',
        },
        {
          id: 's-top-two',
          title: 'Writing tomorrow’s top two tasks',
          context: 'Helped quiet the feeling of carrying work lists into the evening.',
          count: 'Mentioned once',
        },
        {
          id: 's-voice-note',
          title: 'Low-pressure voice notes',
          context: 'Felt like an easy way to stay connected without needing a long call.',
          count: 'Mentioned once',
        },
      ],
      reflectionQuestions: [
        'Which small pause this week felt easiest to return to?',
        'If your evenings had one slightly gentler boundary next week, what might it look like?',
      ],
      suggestedAction: {
        id: 'act-maya-w',
        title: 'Try a gentle evening bookmark',
        description:
          'On one evening this week, jot down the single thing waiting for tomorrow—then close the tab or app with permission to pick it up fresh in the morning.',
        why: 'Based on your note about writing tomorrow’s top two tasks helping you unwind.',
      },
    },
    monthly: {
      id: 'm-maya-nov',
      periodLabel: 'November 2026',
      greeting: 'Your month in soft focus',
      contextNote: 'Based on 16 check-ins across 4 weeks',
      overview:
        'Looking back over November, a few everyday threads came up more than once—mostly around balancing busy days with small pockets of rest.',
      themeCounts: [
        {
          id: 'mt-boundaries',
          name: 'Work & evenings',
          count: 7,
          fill: '#4F7B75',
          summary: 'Came up most often during busy mid-month stretches when schedules felt packed.',
          why: 'Appeared across conversations in weeks 1, 2, and 4.',
        },
        {
          id: 'mt-rest',
          name: 'Small rest moments',
          count: 6,
          fill: '#76A19A',
          summary: 'Short breaks, walks, and quiet tea times appeared steadily whenever you slowed down.',
          why: 'You named small pauses as helpful across 6 check-ins.',
        },
        {
          id: 'mt-connection',
          name: 'Staying connected',
          count: 4,
          fill: '#C28F6D',
          summary: 'Touches of warmth around low-effort check-ins with friends and family.',
          why: 'Mentioned in weeks 2, 3, and 4.',
        },
        {
          id: 'mt-uncertainty',
          name: 'Planning ahead',
          count: 3,
          fill: '#7A8499',
          summary: 'Moments of weighing upcoming year-end plans and wanting to keep things realistic.',
          why: 'Came up mostly in the second half of November.',
        },
      ],
      patterns: [
        {
          id: 'p-shift-1',
          title: 'A gentle shift toward protecting evenings',
          description:
            'In the first half of November, work thoughts often showed up late in the day. By the last two weeks, you started mentioning small wind-down habits more often.',
          why: 'Just a possible observation based on the timing of your notes—feel free to dismiss if it doesn’t fit.',
        },
        {
          id: 'p-shift-2',
          title: 'Simpler routines seemed to stick',
          description:
            'Whenever you talked about a 5–10 minute habit (a short walk, two written tasks), you sounded more likely to return to it than bigger plans.',
          why: 'Noticed across 4 separate conversations this month.',
        },
      ],
      strategies: [
        {
          id: 'ms-walk',
          title: 'Ten-minute midday walk',
          context: 'Most frequently mentioned reset during heavier weeks.',
          count: '4 times',
        },
        {
          id: 'ms-box-breath',
          title: 'Three slow breaths before calls',
          context: 'A quick pause you tried before back-to-back afternoons.',
          count: '3 times',
        },
        {
          id: 'ms-tea',
          title: 'Screen-free tea at night',
          context: 'Noticed as a comforting signal that the day was wrapping up.',
          count: '2 times',
        },
      ],
      reflectionPrompt:
        'Looking back at November as a whole, what small moment or habit would you quietly thank yourself for?',
      defaultIntentions: [
        'Keep evenings a little lighter on at least one weeknight',
        'Leave room for a short walk without needing it to be "productive"',
      ],
    },
    archive: [
      { id: 'a-m-1', type: 'Weekly', label: 'Nov 30 – Dec 6', note: '4 check-ins · Work & rest' },
      { id: 'a-m-2', type: 'Weekly', label: 'Nov 23 – Nov 29', note: '3 check-ins · Quiet weekend' },
      { id: 'a-m-3', type: 'Monthly', label: 'October 2026', note: '13 check-ins · Autumn routines' },
    ],
  },

  occasional: {
    id: 'occasional',
    name: 'Arjun',
    badge: 'Occasional',
    shortDesc: '1–2 check-ins a week',
    tier: 'light',
    weekly: {
      id: 'w-arjun-dec-13',
      periodLabel: 'Dec 7 – Dec 13',
      greeting: 'A brief reflection for your week, Arjun',
      contextNote: 'Drawn from 2 quiet check-ins this week',
      activitySummary: 'You dropped in twice when something was on your mind. Since history is light this week, we kept this summary simple.',
      activityDays: [
        { day: 'Mon', chats: 0, reflections: 0, note: 'Quiet day' },
        { day: 'Tue', chats: 1, reflections: 0, note: 'Checked in before a busy Wednesday' },
        { day: 'Wed', chats: 0, reflections: 0, note: 'Quiet day' },
        { day: 'Thu', chats: 0, reflections: 0, note: 'Quiet day' },
        { day: 'Fri', chats: 1, reflections: 0, note: 'Short Friday reflection' },
        { day: 'Sat', chats: 0, reflections: 0, note: 'Quiet day' },
        { day: 'Sun', chats: 0, reflections: 0, note: 'Quiet day' },
      ],
      themes: [
        {
          id: 't-arjun-prep',
          title: 'Getting ready for big conversations',
          summary:
            'You mentioned thinking through how to word things clearly ahead of an important mid-week meeting.',
          mentions: 'Mentioned once',
          tone: 'sage',
          why: 'Drawn from your Tuesday check-in about preparing notes before talking with your team.',
          snippet: '"Writing down two calm bullet points made it feel less tangled."',
        },
        {
          id: 't-arjun-weekend',
          title: 'Looking forward to slower time',
          summary:
            'By Friday, your note focused on wanting a simpler weekend without packing every hour.',
          mentions: 'Mentioned once',
          tone: 'clay',
          why: 'Shared in your Friday evening check-in.',
          snippet: '"I just want one morning with no alarm and good coffee."',
        },
      ],
      strategies: [
        {
          id: 's-arjun-notes',
          title: 'Jotting down two calm bullet points',
          context: 'Helped untangle thoughts before a tricky conversation.',
          count: 'Mentioned once',
        },
      ],
      reflectionQuestions: [
        'Did anything feel a little lighter after putting it into words this week?',
      ],
      suggestedAction: {
        id: 'act-arjun-w',
        title: 'Keep your next pause easy',
        description:
          'When a conversation feels tangled, you can always drop in for just two minutes to sort one thought—no need for a full check-in.',
        why: 'Inspired by your Tuesday note.',
      },
    },
    monthly: {
      id: 'm-arjun-nov',
      periodLabel: 'November 2026',
      greeting: 'A light look back at November',
      contextNote: 'Based on 4 check-ins — keeping patterns gentle and honest',
      overview:
        'You checked in a handful of times across November. With only a few conversations, we won’t stretch to guess big trends—here are just the threads you brought up.',
      themeCounts: [
        {
          id: 'mt-arjun-clarity',
          name: 'Sorting out next steps',
          count: 2,
          fill: '#4F7B75',
          summary: 'Twice you used chat as a sounding board to break down a decision.',
          why: 'Appeared in two separate November check-ins.',
        },
        {
          id: 'mt-arjun-energy',
          name: 'Making room to recharge',
          count: 2,
          fill: '#C28F6D',
          summary: 'Moments of noticing when you needed a quiet evening.',
          why: 'Appeared once early in the month and once near the end.',
        },
      ],
      patterns: [],
      strategies: [
        {
          id: 'ms-arjun-bullets',
          title: 'Two-bullet thought sort',
          context: 'Used to clarify what mattered most before a meeting.',
          count: '1 time',
        },
      ],
      reflectionPrompt:
        'What is one thing from November you’d like to carry gently into next month?',
      defaultIntentions: [
        'Protect one slow morning when the schedule gets full',
      ],
    },
    archive: [
      { id: 'a-a-1', type: 'Weekly', label: 'Nov 23 – Nov 29', note: '1 check-in · Brief note' },
      { id: 'a-a-2', type: 'Monthly', label: 'October 2026', note: '3 check-ins · Light summary' },
    ],
  },

  minimal: {
    id: 'minimal',
    name: 'Sam',
    badge: 'Minimal history',
    shortDesc: '1 check-in / just starting',
    tier: 'minimal',
    weekly: {
      id: 'w-sam-dec-13',
      periodLabel: 'Dec 7 – Dec 13',
      greeting: 'Welcome to your quiet reflection space, Sam',
      contextNote: 'Based on 1 short check-in so far',
      activitySummary:
        'You stopped by once this week. That isn’t enough history to look for themes or patterns—and that’s completely okay. We’ll never invent insights when there’s little to go on.',
      activityDays: [
        { day: 'Mon', chats: 0, reflections: 0, note: 'Quiet day' },
        { day: 'Tue', chats: 0, reflections: 0, note: 'Quiet day' },
        { day: 'Wed', chats: 1, reflections: 0, note: 'Your first short check-in' },
        { day: 'Thu', chats: 0, reflections: 0, note: 'Quiet day' },
        { day: 'Fri', chats: 0, reflections: 0, note: 'Quiet day' },
        { day: 'Sat', chats: 0, reflections: 0, note: 'Quiet day' },
        { day: 'Sun', chats: 0, reflections: 0, note: 'Quiet day' },
      ],
      themes: [],
      strategies: [],
      reflectionQuestions: [
        'If you felt like leaving yourself a single sentence today, what’s one thing you’ve appreciated or noticed lately?',
      ],
      suggestedAction: {
        id: 'act-sam-w',
        title: 'No rush at all',
        description:
          'Come back whenever something is on your mind. Over time, if you share more, this space will quietly gather threads you might want to revisit.',
        why: 'Shown whenever chat history is just getting started.',
      },
    },
    monthly: {
      id: 'm-sam-nov',
      periodLabel: 'November 2026',
      greeting: 'A calm blank page for November',
      contextNote: 'No monthly history to summarise yet',
      overview:
        'There aren’t enough check-ins in November to create a monthly reflection. Instead of guessing, we’re keeping this space light and quiet until you’d like to use it.',
      themeCounts: [],
      patterns: [],
      strategies: [],
      reflectionPrompt:
        'Optional: Is there a single word or feeling you’d like to remember from this past month?',
      defaultIntentions: [],
    },
    archive: [],
  },
};

export const PERSONA_LIST = [PERSONAS.regular, PERSONAS.occasional, PERSONAS.minimal];
