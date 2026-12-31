import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppLayout } from './components/layout/AppLayout';
import { DashboardPage } from './pages/DashboardPage';
import { ModulesPage } from './pages/ModulesPage';
import { ModuleDetailPage } from './pages/ModuleDetailPage';
import { QuizzesPage } from './pages/QuizzesPage';
import { ProgressPage } from './pages/ProgressPage';
import { BookmarksPage } from './pages/BookmarksPage';
import { SettingsPage } from './pages/SettingsPage';

const LessonDetailPage = lazy(() =>
  import('./pages/LessonDetailPage').then((m) => ({
    default: m.LessonDetailPage,
  }))
);

const PlaygroundPage = lazy(() =>
  import('./pages/PlaygroundPage').then((m) => ({
    default: m.PlaygroundPage,
  }))
);

function PageFallback() {
  return (
    <div className="rounded-xl border border-slate-800 bg-surface-900 p-8 text-center text-sm text-slate-400">
      Loading interactive lab...
    </div>
  );
}

export function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route path="/" element={<AppLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="modules" element={<ModulesPage />} />
          <Route path="modules/:moduleId" element={<ModuleDetailPage />} />
          <Route
            path="lessons/:slug"
            element={
              <Suspense fallback={<PageFallback />}>
                <LessonDetailPage />
              </Suspense>
            }
          />
          <Route
            path="playground"
            element={
              <Suspense fallback={<PageFallback />}>
                <PlaygroundPage />
              </Suspense>
            }
          />
          <Route path="quizzes" element={<QuizzesPage />} />
          <Route path="progress" element={<ProgressPage />} />
          <Route path="bookmarks" element={<BookmarksPage />} />
          <Route path="settings" element={<SettingsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
