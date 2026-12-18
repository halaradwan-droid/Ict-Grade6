export type Language = 'ar' | 'en';

export type AppView = 'world' | 'lessons' | 'games' | 'ai';

export interface LocalizedText {
  ar: string;
  en: string;
}

export interface TermItem {
  term: string;
  def: string;
}

export interface ExampleItem {
  text: string;
  enriched: boolean;
}

export interface MindMapChild {
  label: string;
  info: string;
}

export interface MindMapBranch {
  title: string;
  color: string;
  children: MindMapChild[];
}

export interface QuizQuestion {
  q: string;
  opts: string[];
  ans: number;
  exp: string;
}

export interface DetailedExplanation {
  coreTitle: string;
  coreBody: string;
  stepsTitle: string;
  steps: Array<{ title: string; detail: string }>;
  comparisonTitle: string;
  comparisonHeaders: [string, string, string];
  comparisonRows: Array<[string, string, string]>;
  examTipTitle: string;
  examTip: string;
}

export interface LessonLocalizedContent {
  unitTitle: string;
  title: string;
  heroHost: string;
  intro: string;
  objectives: string[];
  summary: string;
  detailedExplanation: DetailedExplanation;
  terms: TermItem[];
  examples: ExampleItem[];
  mindMap: {
    center: string;
    branches: MindMapBranch[];
  };
  quiz: QuizQuestion[];
}

export interface LessonRecord {
  id: number;
  unit: 1 | 2;
  num: number;
  modelType:
    | 'network'
    | 'vr'
    | 'assistive'
    | 'search'
    | 'os'
    | 'html'
    | 'gaming'
    | 'security'
    | 'shield'
    | 'stocks'
    | 'cloud'
    | 'drive';
  activityType:
    | 'networkBuilder'
    | 'techClassifier'
    | 'assistiveMatcher'
    | 'searchLab'
    | 'osSelector'
    | 'htmlSandbox'
    | 'safetyAudit'
    | 'passwordLab'
    | 'phishingSpotter'
    | 'stockSim'
    | 'cloudPlanner'
    | 'driveShareLab';
  ar: LessonLocalizedContent;
  en: LessonLocalizedContent;
}

export interface LessonProgressEntry {
  read: boolean;
  explained: boolean;
  mindmap: boolean;
  activity: boolean;
  quiz: boolean;
}

export interface AppState {
  lang: Language;
  stars: number;
  xp: number;
  soundEnabled: boolean;
  currentView: AppView;
  currentLessonId: number;
  lessonProgress: Record<number, LessonProgressEntry>;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
}

export type TutorMode = 'chat' | 'explain' | 'solve' | 'practice';
