import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Circle,
  PlayCircle,
} from 'lucide-react';
import {
  getLessonsByModule,
  getModuleById,
  LEARNING_MODULES,
  LESSONS,
  ModuleId,
} from '@devvisual/shared';
import { useAppSelector } from '../store/hooks';
import { ModuleIcon } from '../components/common/ModuleIcon';

export function ModuleDetailPage() {
  const { moduleId } = useParams<{ moduleId: string }>();
  const mod = getModuleById(LEARNING_MODULES, moduleId as ModuleId);
  const progress = useAppSelector((state) => state.progress);

  if (!mod) {
    return (
      <div className="rounded-xl border border-slate-800 bg-surface-900 p-8 text-center space-y-3">
        <h2 className="text-lg font-bold text-white">Module not found</h2>
        <Link to="/modules" className="text-sm text-violet-400 hover:underline">
          Back to Modules
        </Link>
      </div>
    );
  }

  const liveLessons = getLessonsByModule(LESSONS, mod.id);

  return (
    <div className="space-y-6">
      <Link
        to="/modules"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-white"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Modules
      </Link>

      <div className="rounded-2xl border border-slate-800 bg-surface-900 p-6 flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-start gap-4 max-w-2xl">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
            style={{ backgroundColor: mod.accentBg }}
          >
            <ModuleIcon
              name={mod.icon}
              className="w-6 h-6"
              style={{ color: mod.color }}
            />
          </div>
          <div className="space-y-1.5">
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Module {mod.order} · {mod.difficulty}
            </div>
            <h1 className="text-2xl font-bold text-white">{mod.title}</h1>
            <p className="text-sm text-slate-300 leading-relaxed">
              {mod.description}
            </p>
          </div>
        </div>
        <div className="text-xs font-mono text-slate-400">
          {liveLessons.length} interactive · {mod.plannedTopics.length} total topics
        </div>
      </div>

      {liveLessons.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-base font-bold text-white">
            Interactive Lessons (Available Now)
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {liveLessons.map((lesson) => {
              const isDone =
                progress.lessons[lesson.id]?.status === 'completed';
              return (
                <Link
                  key={lesson.id}
                  to={`/lessons/${lesson.slug}`}
                  className="group rounded-xl border border-slate-800 bg-surface-900 hover:border-violet-500/40 p-5 space-y-3 transition-colors"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-300">
                      <PlayCircle className="w-4 h-4" />
                      Interactive Demo
                    </span>
                    {isDone ? (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-400">
                        <CheckCircle2 className="w-4 h-4" />
                        Completed
                      </span>
                    ) : (
                      <span className="text-xs text-slate-400 font-mono">
                        {lesson.estimatedMinutes} min
                      </span>
                    )}
                  </div>
                  <h3 className="text-base font-semibold text-white group-hover:text-violet-200">
                    {lesson.title}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {lesson.summary}
                  </p>
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-300 pt-1">
                    Open Lesson
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      <section className="space-y-3">
        <h2 className="text-base font-bold text-white">
          Complete Module Curriculum Roadmap
        </h2>
        <div className="rounded-xl border border-slate-800 bg-surface-900 divide-y divide-slate-800/80">
          {mod.plannedTopics.map((topic, idx) => (
            <div
              key={topic}
              className="px-4 py-3 flex items-center justify-between gap-3 text-sm"
            >
              <div className="flex items-center gap-3">
                <Circle className="w-4 h-4 text-slate-600 shrink-0" />
                <span className="text-slate-200">{topic}</span>
              </div>
              <span className="text-[11px] font-mono text-slate-500">
                #{String(idx + 1).padStart(2, '0')}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
