export type ModuleId =
  | 'javascript'
  | 'react'
  | 'redux-toolkit'
  | 'rtk-query'
  | 'react-native'
  | 'backend-database';

export type DifficultyLevel = 'beginner' | 'intermediate' | 'advanced';

export type DemoType =
  | 'rtk-counter'
  | 'rtk-todo'
  | 'rtk-multi-slice'
  | 'rtk-query-users'
  | 'rtk-query-advanced'
  | 'js-scope-hoisting'
  | 'js-closures'
  | 'js-destructuring-spread'
  | 'js-array-methods'
  | 'js-event-loop'
  | 'react-props-lifting'
  | 'react-usestate-render'
  | 'react-useeffect-lifecycle'
  | 'react-useref'
  | 'react-memo-callback'
  | 'react-forms-custom-hooks'
  | 'react-context'
  | 'rn-core-basics'
  | 'none';

export interface LearningModule {
  id: ModuleId;
  order: number;
  title: string;
  shortTitle: string;
  description: string;
  icon: string;
  color: string;
  accentBg: string;
  difficulty: DifficultyLevel;
  estimatedHours: number;
  priority: 'core' | 'high' | 'standard';
  plannedTopics: string[];
}

export interface CodeLineExplanation {
  lines: number[];
  title: string;
  explanation: string;
  keywords?: string[];
}

export interface CodeExample {
  id: string;
  title: string;
  filename: string;
  language: 'typescript' | 'tsx' | 'javascript' | 'json' | 'sql' | 'csharp';
  code: string;
  output?: string;
  lineExplanations: CodeLineExplanation[];
}

export interface FlowNodeDef {
  id: string;
  label: string;
  subtitle?: string;
  kind: 'ui' | 'event' | 'action' | 'middleware' | 'reducer' | 'store' | 'cache' | 'network' | 'server' | 'selector';
  x: number;
  y: number;
}

export interface FlowEdgeDef {
  id: string;
  source: string;
  target: string;
  label?: string;
  animated?: boolean;
}

export interface ExecutionStep {
  stepIndex: number;
  title: string;
  description: string;
  activeNodeId: string;
  activeEdgeId?: string;
  highlightedLines: number[];
  stateSnapshotLabel: string;
  stateSnapshot: Record<string, unknown>;
}

export interface CommonMistake {
  id: string;
  title: string;
  wrongCode: string;
  rightCode: string;
  whyItMatters: string;
}

export interface PracticeExercise {
  id: string;
  title: string;
  difficulty: DifficultyLevel;
  prompt: string;
  hints: string[];
  solutionCode: string;
}

export interface QuizOption {
  id: string;
  label: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: QuizOption[];
  correctOptionId: string;
  explanation: string;
}

export interface ComparisonRow {
  aspect: string;
  reduxToolkit: string;
  rtkQuery: string;
}

export interface Lesson {
  id: string;
  slug: string;
  moduleId: ModuleId;
  title: string;
  summary: string;
  difficulty: DifficultyLevel;
  estimatedMinutes: number;
  demoType: DemoType;
  isInteractive: boolean;
  objectives: string[];
  whatIsIt: string;
  whyDoWeNeedIt: string;
  problemItSolves: string;
  howItWorksInternally: string[];
  realWorldAnalogy: {
    title: string;
    description: string;
  };
  realWorldExample: string;
  comparison?: {
    title: string;
    rows: ComparisonRow[];
  };
  flowNodes: FlowNodeDef[];
  flowEdges: FlowEdgeDef[];
  defaultSteps: ExecutionStep[];
  codeExamples: CodeExample[];
  commonMistakes: CommonMistake[];
  exercises: PracticeExercise[];
  quiz: QuizQuestion[];
}

export interface LessonProgress {
  lessonId: string;
  status: 'not_started' | 'in_progress' | 'completed';
  quizScore?: number;
  quizTotal?: number;
  lastViewedAt: string;
  completedAt?: string;
  timeSpentMinutes: number;
}

export interface LearningProgressState {
  lessons: Record<string, LessonProgress>;
  bookmarks: string[];
  recentLessonIds: string[];
  streakDays: number;
  lastActiveDate: string;
  totalMinutes: number;
}

export interface TodoItem {
  id: string;
  title: string;
  completed: boolean;
  createdAt: string;
}

export interface MockUser {
  id: string;
  name: string;
  email: string;
  role: 'Intern' | 'Junior Dev' | 'Senior Dev' | 'Tech Lead';
  department: string;
}

export interface ApiTraceEntry {
  id: string;
  timestamp: string;
  method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  url: string;
  status: number | 'PENDING' | 'CACHE_HIT' | 'ERROR';
  headers: Record<string, string>;
  requestBody?: unknown;
  responseBody?: unknown;
  durationMs: number;
  cacheTags: string[];
  note: string;
}
