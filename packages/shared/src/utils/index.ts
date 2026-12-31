import { LearningModule, LearningProgressState, Lesson, ModuleId } from '../types';

export function getLessonsByModule(lessons: Lesson[], moduleId: ModuleId): Lesson[] {
  return lessons.filter((lesson) => lesson.moduleId === moduleId);
}

export function getLessonBySlug(lessons: Lesson[], slug: string): Lesson | undefined {
  return lessons.find((lesson) => lesson.slug === slug);
}

export function getModuleById(
  modules: LearningModule[],
  moduleId: ModuleId
): LearningModule | undefined {
  return modules.find((mod) => mod.id === moduleId);
}

export function getModuleCompletionPercent(
  lessons: Lesson[],
  moduleId: ModuleId,
  progress: LearningProgressState
): number {
  const moduleLessons = getLessonsByModule(lessons, moduleId);
  if (moduleLessons.length === 0) {
    return 0;
  }
  const completedCount = moduleLessons.filter(
    (lesson) => progress.lessons[lesson.id]?.status === 'completed'
  ).length;
  return Math.round((completedCount / moduleLessons.length) * 100);
}

export function getOverallCompletionStats(
  lessons: Lesson[],
  progress: LearningProgressState
): {
  completedLessons: number;
  inProgressLessons: number;
  totalLessons: number;
  percent: number;
  averageQuizScore: number;
} {
  const totalLessons = lessons.length;
  let completedLessons = 0;
  let inProgressLessons = 0;
  let quizSum = 0;
  let quizCount = 0;

  for (const lesson of lessons) {
    const entry = progress.lessons[lesson.id];
    if (!entry) continue;
    if (entry.status === 'completed') completedLessons += 1;
    if (entry.status === 'in_progress') inProgressLessons += 1;
    if (typeof entry.quizScore === 'number' && typeof entry.quizTotal === 'number' && entry.quizTotal > 0) {
      quizSum += (entry.quizScore / entry.quizTotal) * 100;
      quizCount += 1;
    }
  }

  return {
    completedLessons,
    inProgressLessons,
    totalLessons,
    percent: totalLessons === 0 ? 0 : Math.round((completedLessons / totalLessons) * 100),
    averageQuizScore: quizCount === 0 ? 0 : Math.round(quizSum / quizCount),
  };
}

export function getRecommendedNextLesson(
  lessons: Lesson[],
  progress: LearningProgressState
): Lesson | undefined {
  const inProgress = lessons.find(
    (lesson) => progress.lessons[lesson.id]?.status === 'in_progress'
  );
  if (inProgress) return inProgress;

  const unstarted = lessons.find(
    (lesson) => !progress.lessons[lesson.id] || progress.lessons[lesson.id].status === 'not_started'
  );
  return unstarted ?? lessons[0];
}

export function createInitialProgressState(): LearningProgressState {
  return {
    lessons: {},
    bookmarks: [],
    recentLessonIds: [],
    streakDays: 1,
    lastActiveDate: new Date().toISOString().slice(0, 10),
    totalMinutes: 0,
  };
}

export function formatTimestamp(date: Date = new Date()): string {
  return date.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}
