import { configureStore } from '@reduxjs/toolkit';
import progressReducer from './progressSlice';
import counterDemoReducer from './counterDemoSlice';
import todoDemoReducer from './todoDemoSlice';
import { usersDemoApi } from './usersDemoApi';

export const store = configureStore({
  reducer: {
    progress: progressReducer,
    counterDemo: counterDemoReducer,
    todoDemo: todoDemoReducer,
    [usersDemoApi.reducerPath]: usersDemoApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(usersDemoApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
