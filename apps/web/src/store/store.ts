import { configureStore } from '@reduxjs/toolkit';
import progressReducer from './progressSlice';
import counterDemoReducer from './counterDemoSlice';
import todoDemoReducer from './todoDemoSlice';
import { usersDemoApi } from './usersDemoApi';
import {
  multiCartReducer,
  multiNotificationReducer,
  multiUserReducer,
} from './multiSliceDemo';

export const store = configureStore({
  reducer: {
    progress: progressReducer,
    counterDemo: counterDemoReducer,
    todoDemo: todoDemoReducer,
    multiUser: multiUserReducer,
    multiCart: multiCartReducer,
    multiNotifications: multiNotificationReducer,
    [usersDemoApi.reducerPath]: usersDemoApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(usersDemoApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
