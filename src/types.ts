export type QuizOption = { label: string; points: number };

export type QuizQuestion = {
  id: string;
  category: string;
  prompt: string;
  helper: string;
  options: QuizOption[];
};

export type CategoryScore = {
  id: string;
  label: string;
  accent: string;
  percent: number;
};

export type FocusArea = CategoryScore & {
  title: string;
  detail: string;
  action: string;
};

export type Assessment = {
  score: number;
  band: { id: string; label: string; blurb: string };
  breakdown: CategoryScore[];
  focus: FocusArea[];
  strongest: { id: string; label: string; percent: number };
  summary: string;
  assessedAt: string;
};

export type Profile = {
  name: string;
  answers: number[];
  assessment: Assessment;
  completedAt: string;
};

export type LogKind = 'glucose' | 'meal' | 'activity';

export type LogEntry = {
  id: string;
  kind: LogKind;
  label: string;
  value: number | null;
  at: string;
};

export type LibraryItem = {
  id: string;
  tag: string;
  title: string;
  minutes: number;
  summary: string;
  body: string[];
};

export type TabId = 'home' | 'track' | 'insights' | 'learn' | 'profile';
