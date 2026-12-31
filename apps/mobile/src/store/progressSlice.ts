import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import {
  createInitialProgressState,
  LearningProgressState,
} from '@devvisual/shared';

const progressSlice = createSlice({
  name: 'progress',
  initialState: createInitialProgressState() as LearningProgressState,
  reducers: {
    hydrateProgress: (_state, action: PayloadAction<LearningProgressState>) =>
      action.payload,
    markLessonViewed: (state, action: PayloadAction<string>) => {
      const lessonId = action.payload;
      const now = new Date().toISOString();
      const existing = state.lessons[lessonId];
      if (!existing) {
        state.lessons[lessonId] = {
          lessonId,
          status: 'in_progress',
          lastViewedAt: now,
          timeSpentMinutes: 1,
        };
      } else {
        existing.lastViewedAt = now;
      }
      state.recentLessonIds = [
        lessonId,
        ...state.recentLessonIds.filter((id) => id !== lessonId),
      ].slice(0, 6);
    },
    toggleLessonCompleted: (
      state,
      action: PayloadAction<{ lessonId: string; minutes?: number }>
    ) => {
      const { lessonId, minutes = 10 } = action.payload;
      const now = new Date().toISOString();
      const existing = state.lessons[lessonId];
      if (existing && existing.status === 'completed') {
        existing.status = 'in_progress';
        existing.completedAt = undefined;
      } else {
        state.lessons[lessonId] = {
          lessonId,
          status: 'completed',
          quizScore: existing?.quizScore,
          quizTotal: existing?.quizTotal,
          lastViewedAt: now,
          completedAt: now,
          timeSpentMinutes: (existing?.timeSpentMinutes ?? 0) + minutes,
        };
        state.totalMinutes += minutes;
      }
    },
    saveQuizScore: (
      state,
      action: PayloadAction<{ lessonId: string; score: number; total: number }>
    ) => {
      const { lessonId, score, total } = action.payload;
      const existing = state.lessons[lessonId];
      state.lessons[lessonId] = {
        lessonId,
        status: existing?.status === 'completed' ? 'completed' : 'in_progress',
        lastViewedAt: new Date().toISOString(),
        completedAt: existing?.completedAt,
        timeSpentMinutes: (existing?.timeSpentMinutes ?? 0) + 2,
        quizScore: score,
        quizTotal: total,
      };
      state.totalMinutes += 2;
    },
    resetAllProgress: () => createInitialProgressState(),
  },
});

export const {
  hydrateProgress,
  markLessonViewed,
  toggleLessonCompleted,
  saveQuizScore,
  resetAllProgress,
} = progressSlice.actions;

export default progressSlice.reducer;
