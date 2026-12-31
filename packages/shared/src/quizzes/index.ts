import { Lesson, QuizQuestion } from '../types';

export interface QuizSummaryItem {
  lessonId: string;
  lessonSlug: string;
  lessonTitle: string;
  moduleId: Lesson['moduleId'];
  questions: QuizQuestion[];
}

export function getAllQuizzes(lessons: Lesson[]): QuizSummaryItem[] {
  return lessons
    .filter((lesson) => lesson.quiz.length > 0)
    .map((lesson) => ({
      lessonId: lesson.id,
      lessonSlug: lesson.slug,
      lessonTitle: lesson.title,
      moduleId: lesson.moduleId,
      questions: lesson.quiz,
    }));
}
