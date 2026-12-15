// Quiz content, scoring weights and the learning library.
// Every option carries points from 0 to 3, so a category score is simply the
// average points divided by 3 expressed as a percentage.

export const categories = [
  {
    id: 'monitoring',
    label: 'Monitoring',
    accent: '#2f6690',
    focusTitle: 'Build a gentle checking rhythm',
    focusDetail:
      'Checking a few times a week turns guesswork into a pattern you and your clinician can act on.',
    action: 'Log one reading today in the Track tab — morning or after a meal.',
  },
  {
    id: 'nutrition',
    label: 'Nutrition',
    accent: '#3f8ea3',
    focusTitle: 'Steady the sugar in your day',
    focusDetail:
      'Liquid sugar is the fastest way to spike a reading. Swapping it for water or unsweetened drinks shows up within days.',
    action: 'Swap one sugary drink for water today and note it in Track.',
  },
  {
    id: 'activity',
    label: 'Activity',
    accent: '#4f9d7a',
    focusTitle: 'Move a little, more often',
    focusDetail:
      'Muscles take up sugar when they move. Short walks after meals are as useful as one long session.',
    action: 'Take a 10-minute walk after your largest meal.',
  },
  {
    id: 'sleep',
    label: 'Sleep',
    accent: '#5d86b8',
    focusTitle: 'Protect your night hours',
    focusDetail:
      'Short nights lift stress hormones, which pushes morning readings up even when you ate well.',
    action: 'Set a wind-down alarm 30 minutes before bed.',
  },
  {
    id: 'energy',
    label: 'Energy',
    accent: '#7a6aa8',
    focusTitle: 'Notice your energy pattern',
    focusDetail:
      'An afternoon crash is a common clue. Tracking when it happens helps you link it to meals.',
    action: 'Log a note the next time you feel a mid-day dip.',
  },
];

export const questions = [
  {
    id: 'checking',
    category: 'monitoring',
    prompt: 'How often do you check your blood sugar?',
    helper: 'Include readings taken at home or at a clinic.',
    options: [
      { label: 'Never', points: 0 },
      { label: 'A few times a month', points: 1 },
      { label: 'A few times a week', points: 2 },
      { label: 'Daily', points: 3 },
    ],
  },
  {
    id: 'sugary-drinks',
    category: 'nutrition',
    prompt: 'On a typical day, how many sugary drinks do you have?',
    helper: 'Soda, sweetened coffee, juice and energy drinks all count.',
    options: [
      { label: 'Three or more', points: 0 },
      { label: 'Two', points: 1 },
      { label: 'One', points: 2 },
      { label: 'None', points: 3 },
    ],
  },
  {
    id: 'movement',
    category: 'activity',
    prompt: 'How many days a week are you active for 30 minutes or more?',
    helper: 'Walking counts.',
    options: [
      { label: 'None', points: 0 },
      { label: 'One or two days', points: 1 },
      { label: 'Three or four days', points: 2 },
      { label: 'Five or more days', points: 3 },
    ],
  },
  {
    id: 'sleep',
    category: 'sleep',
    prompt: 'How many hours do you usually sleep at night?',
    helper: 'Think about a normal week, not your best night.',
    options: [
      { label: 'Less than 5', points: 0 },
      { label: 'About 5 to 6', points: 1 },
      { label: 'About 6 to 7', points: 2 },
      { label: '7 to 9', points: 3 },
    ],
  },
  {
    id: 'energy',
    category: 'energy',
    prompt: 'How would you describe your energy through the day?',
    helper: 'Choose the option closest to most days.',
    options: [
      { label: 'I crash after meals', points: 0 },
      { label: 'I often feel tired', points: 1 },
      { label: 'Fairly steady', points: 2 },
      { label: 'Consistently good', points: 3 },
    ],
  },
];

export const library = [
  {
    id: 'readings',
    tag: 'Basics',
    title: 'What your readings actually mean',
    minutes: 3,
    summary:
      'A single number is a snapshot. Two or three a week is what turns snapshots into a trend.',
    body: [
      'For most adults managing blood sugar at home, a reading before breakfast is often between 70 and 130 mg/dL, and a reading one to two hours after a meal stays under 180 mg/dL. Your own targets may differ — your clinician sets them with you.',
      'Readings move with food, sleep, stress, illness and medication. That is why one high number is not a verdict, and one good number is not the finish line.',
      'Log the time you took the reading. A pattern of high mornings points at sleep and late meals; a pattern of high evenings points at portions and movement.',
    ],
  },
  {
    id: 'plate',
    tag: 'Nutrition',
    title: 'The half-plate habit',
    minutes: 2,
    summary: 'Fill half your plate with vegetables, a quarter with protein, a quarter with starch.',
    body: [
      'The half-plate habit asks for no counting. Fill half of the plate with non-starchy vegetables, a quarter with protein, and a quarter with a starch you enjoy.',
      'Eating the vegetables and protein first slows how quickly glucose arrives in the blood, which smooths the rise after a meal.',
      'It works with any cuisine. Rice, roti, pasta and potatoes all fit — the plate simply sets how much of them you have.',
    ],
  },
  {
    id: 'walking',
    tag: 'Activity',
    title: 'Why a walk after eating helps',
    minutes: 2,
    summary: 'Moving muscles pull sugar out of the bloodstream without needing extra insulin.',
    body: [
      'Muscle contractions move glucose into cells through a door that does not need insulin. Ten to fifteen minutes of easy walking after a meal is enough to lower the rise.',
      'You do not need a gym or a full session. A walk to the shop, a few laps of the corridor, or standing while tidying all count.',
      'Consistency beats intensity. Four short walks across the week will show up in your readings faster than one long effort.',
    ],
  },
  {
    id: 'sleep-sugar',
    tag: 'Sleep',
    title: 'Sleep is part of your glucose picture',
    minutes: 3,
    summary: 'One short night can lift morning numbers even when your meals were perfect.',
    body: [
      'Sleep debt raises cortisol, and cortisol makes the liver release extra glucose. A five-hour night can lift your morning reading into a range you would normally see after a snack.',
      'Protecting a regular bedtime is one of the few things that improves fasting readings without any change to food.',
      'If you wake often, flag it in your notes. Night waking plus high mornings is worth mentioning to your clinician.',
    ],
  },
  {
    id: 'energy-dips',
    tag: 'Energy',
    title: 'Reading your afternoon dip',
    minutes: 2,
    summary: 'A crash at the same hour most days is data, not a character flaw.',
    body: [
      'A steady dip two hours after lunch usually tracks a large, mostly refined-carbohydrate meal.',
      'Note the time and what you ate. If the dip follows a specific lunch twice, you have found a personal trigger without needing a lab.',
      'Protein and fibre at that meal are the usual fix. Add a note to Track and look for the pattern in Insights.',
    ],
  },
  {
    id: 'when-to-call',
    tag: 'Safety',
    title: 'When to contact a clinician promptly',
    minutes: 2,
    summary: 'At-home tracking is a companion, not a diagnosis. Some signs deserve a call.',
    body: [
      'Contact a clinician if you see repeated readings above 300 mg/dL, readings below 70 mg/dL, confusion, vomiting, or breath that smells fruity.',
      'Persistent thirst, frequent urination and blurred vision also deserve attention.',
      'Bring your logged readings with you. A week of time-stamped numbers is far more useful to a clinician than a single value.',
    ],
  },
];
