import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Flame,
  PlayCircle,
  Sparkles,
  Trophy,
} from 'lucide-react';
import {
  getModuleCompletionPercent,
  getOverallCompletionStats,
  getRecommendedNextLesson,
  LEARNING_MODULES,
  LESSONS,
} from '@devvisual/shared';
import { useAppSelector } from '../store/hooks';
import { ModuleIcon } from '../components/common/ModuleIcon';

export function DashboardPage() {
  const progress = useAppSelector((state) => state.progress);
  const stats = getOverallCompletionStats(LESSONS, progress);
  const recommended = getRecommendedNextLesson(LESSONS, progress);
  const recentLessons = progress.recentLessonIds
    .map((id) => LESSONS.find((l) => l.id === id))
    .filter((l): l is (typeof LESSONS)[number] => Boolean(l));

  return (
    <div className="space-y-8">
      <section className="relative overflow-hidden rounded-2xl border border-slate-800 bg-gradient-to-br from-surface-900 via-surface-900 to-violet-950/40 p-6 sm:p-8">
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full bg-violet-500/15 border border-violet-500/25 px-3 py-1 text-xs font-medium text-violet-200">
            <Sparkles className="w-3.5 h-3.5" />
            Visual Learning Engine · Milestone 1
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
            Don’t just read code.{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-cyan-400">
              Watch it execute.
            </span>
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
            DevVisual helps interns and junior developers master JavaScript, React, Redux Toolkit, RTK Query, and React Native through real interactive state flows, live action logs, and step-by-step explanations.
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            {recommended && (
              <Link
                to={`/lessons/${recommended.slug}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-sm font-semibold text-white shadow-lg shadow-violet-600/25 transition-colors"
              >
                <PlayCircle className="w-4 h-4" />
                Continue: {recommended.title.split(':')[0]}
              </Link>
            )}
            <Link
              to="/playground"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-sm font-semibold text-slate-100 transition-colors"
            >
              Open Interactive Playground
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-800 bg-surface-900 p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-slate-400">
              Completed Lessons
            </span>
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-bold text-white font-mono">
            {stats.completedLessons} / {stats.totalLessons}
          </div>
          <div className="text-xs text-slate-400 mt-1">
            {stats.percent}% of live milestone
          </div>
        </div>

        <div className="rounded-xl border border-slate-800 bg-surface-900 p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-slate-400">
              Average Quiz Score
            </span>
            <Trophy className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl font-bold text-white font-mono">
            {stats.averageQuizScore}%
          </div>
          <div className="text-xs text-slate-400 mt-1">
            Saved locally in your browser
          </div>
        </div>

        <div className="rounded-xl border border-slate-800 bg-surface-900 p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-slate-400">
              Learning Streak
            </span>
            <Flame className="w-4 h-4 text-orange-400" />
          </div>
          <div className="text-2xl font-bold text-white font-mono">
            {progress.streakDays} day
          </div>
          <div className="text-xs text-slate-400 mt-1">
            Keep practicing daily
          </div>
        </div>

        <div className="rounded-xl border border-slate-800 bg-surface-900 p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-slate-400">
              Learning Time
            </span>
            <Clock className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="text-2xl font-bold text-white font-mono">
            {progress.totalMinutes} min
          </div>
          <div className="text-xs text-slate-400 mt-1">
            Tracked across completed steps
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-white">
              Featured Interactive Lessons
            </h2>
            <p className="text-xs text-slate-400">
              Powered by real Redux Toolkit slices and RTK Query cache hooks
            </p>
          </div>
          <Link
            to="/playground"
            className="text-xs font-semibold text-violet-400 hover:text-violet-300"
          >
            View all →
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {LESSONS.map((lesson) => {
            const mod = LEARNING_MODULES.find((m) => m.id === lesson.moduleId);
            const lessonStatus = progress.lessons[lesson.id]?.status;
            return (
              <Link
                key={lesson.id}
                to={`/lessons/${lesson.slug}`}
                className="group rounded-xl border border-slate-800 bg-surface-900 hover:border-violet-500/40 p-5 flex flex-col justify-between transition-all"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="text-[11px] font-semibold px-2 py-0.5 rounded-full"
                      style={{
                        color: mod?.color ?? '#a78bfa',
                        backgroundColor: mod?.accentBg ?? 'rgba(124,58,237,0.14)',
                      }}
                    >
                      {mod?.shortTitle}
                    </span>
                    {lessonStatus === 'completed' ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-400">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Done
                      </span>
                    ) : (
                      <span className="text-[11px] text-slate-400 font-mono">
                        {lesson.estimatedMinutes} min
                      </span>
                    )}
                  </div>
                  <h3 className="text-base font-semibold text-white group-hover:text-violet-200 transition-colors">
                    {lesson.title}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {lesson.summary}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs font-semibold text-violet-300">
                  <span>Start interactive lesson</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-white">Learning Modules</h2>
          <Link
            to="/modules"
            className="text-xs font-semibold text-violet-400 hover:text-violet-300"
          >
            Browse curriculum →
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {LEARNING_MODULES.map((mod) => {
            const pct = getModuleCompletionPercent(LESSONS, mod.id, progress);
            const liveCount = LESSONS.filter((l) => l.moduleId === mod.id).length;
            return (
              <Link
                key={mod.id}
                to={`/modules/${mod.id}`}
                className="rounded-xl border border-slate-800 bg-surface-900 hover:border-slate-700 p-5 space-y-3 transition-colors"
              >
                <div className="flex items-start justify-between gap-3">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: mod.accentBg }}
                  >
                    <ModuleIcon
                      name={mod.icon}
                      className="w-5 h-5"
                      style={{ color: mod.color }}
                    />
                  </div>
                  <span
                    className={`text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full border ${
                      liveCount > 0
                        ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20'
                        : 'bg-slate-800 text-slate-400 border-slate-700'
                    }`}
                  >
                    {liveCount > 0 ? `${liveCount} Live` : 'Planned'}
                  </span>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-white">
                    {mod.title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                    {mod.description}
                  </p>
                </div>
                <div className="space-y-1.5 pt-1">
                  <div className="flex justify-between text-[11px] text-slate-400">
                    <span>{mod.plannedTopics.length} topics</span>
                    <span className="font-mono text-slate-300">{pct}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{
                        width: `${pct}%`,
                        backgroundColor: mod.color,
                      }}
                    />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {recentLessons.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-white">Recently Viewed</h2>
          <div className="flex flex-wrap gap-3">
            {recentLessons.map((lesson) => (
              <Link
                key={lesson.id}
                to={`/lessons/${lesson.slug}`}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-surface-900 hover:border-violet-500/40 px-4 py-2 text-xs font-medium text-slate-200 transition-colors"
              >
                <PlayCircle className="w-4 h-4 text-violet-400" />
                {lesson.title}
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
