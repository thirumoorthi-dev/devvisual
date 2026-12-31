import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import {
  createInitialProgressState,
  LearningProgressState,
} from '@devvisual/shared';

const STORAGE_KEY = 'devvisual_progress_v1';

function loadInitialState(): LearningProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialProgressState();
    const parsed = JSON.parse(raw) as LearningProgressState;
    return {
      ...createInitialProgressState(),
      ...parsed,
    };
  } catch {
    return createInitialProgressState();
  }
}

function persistState(state: LearningProgressState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    return;
  }
}

const progressSlice = createSlice({
  name: 'progress',
  initialState: loadInitialState(),
  reducers: {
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
        if (existing.status === 'not_started') {
          existing.status = 'in_progress';
        }
      }
      state.recentLessonIds = [
        lessonId,
        ...state.recentLessonIds.filter((id) => id !== lessonId),
      ].slice(0, 6);
      persistState(state);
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
      persistState(state);
    },
    saveQuizScore: (
      state,
      action: PayloadAction<{ lessonId: string; score: number; total: number }>
    ) => {
      const { lessonId, score, total } = action.payload;
      const now = new Date().toISOString();
      const existing = state.lessons[lessonId];
      state.lessons[lessonId] = {
        lessonId,
        status: existing?.status === 'completed' ? 'completed' : 'in_progress',
        lastViewedAt: now,
        completedAt: existing?.completedAt,
        timeSpentMinutes: (existing?.timeSpentMinutes ?? 0) + 2,
        quizScore: score,
        quizTotal: total,
      };
      state.totalMinutes += 2;
      persistState(state);
    },
    toggleBookmark: (state, action: PayloadAction<string>) => {
      const lessonId = action.payload;
      if (state.bookmarks.includes(lessonId)) {
        state.bookmarks = state.bookmarks.filter((id) => id !== lessonId);
      } else {
        state.bookmarks.push(lessonId);
      }
      persistState(state);
    },
    resetAllProgress: () => {
      const fresh = createInitialProgressState();
      persistState(fresh);
      return fresh;
    },
  },
});

export const {
  markLessonViewed,
  toggleLessonCompleted,
  saveQuizScore,
  toggleBookmark,
  resetAllProgress,
} = progressSlice.actions;

export default progressSlice.reducer;
