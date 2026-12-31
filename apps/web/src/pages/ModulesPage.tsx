import { Link } from 'react-router-dom';
import { ArrowRight, Clock } from 'lucide-react';
import {
  getModuleCompletionPercent,
  LEARNING_MODULES,
  LESSONS,
} from '@devvisual/shared';
import { useAppSelector } from '../store/hooks';
import { ModuleIcon } from '../components/common/ModuleIcon';

export function ModulesPage() {
  const progress = useAppSelector((state) => state.progress);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Learning Modules</h1>
        <p className="text-sm text-slate-400 mt-1">
          Structured visual curriculum from JavaScript basics through Redux Toolkit, RTK Query, React Native, and ASP.NET Core + PostgreSQL.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {LEARNING_MODULES.map((mod) => {
          const liveCount = LESSONS.filter((l) => l.moduleId === mod.id).length;
          const pct = getModuleCompletionPercent(LESSONS, mod.id, progress);

          return (
            <div
              key={mod.id}
              className="rounded-2xl border border-slate-800 bg-surface-900 p-6 flex flex-col justify-between gap-4"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                      style={{ backgroundColor: mod.accentBg }}
                    >
                      <ModuleIcon
                        name={mod.icon}
                        className="w-5 h-5"
                        style={{ color: mod.color }}
                      />
                    </div>
                    <div>
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                        Module {mod.order}
                      </div>
                      <h2 className="text-base font-bold text-white">
                        {mod.title}
                      </h2>
                    </div>
                  </div>
                  <span
                    className={`text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full border shrink-0 ${
                      liveCount > 0
                        ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20'
                        : 'bg-slate-800 text-slate-400 border-slate-700'
                    }`}
                  >
                    {liveCount > 0 ? `${liveCount} Interactive` : 'Roadmap'}
                  </span>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed">
                  {mod.description}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {mod.plannedTopics.slice(0, 6).map((topic) => (
                    <span
                      key={topic}
                      className="text-[11px] px-2 py-0.5 rounded-md bg-surface-850 border border-slate-800 text-slate-300"
                    >
                      {topic}
                    </span>
                  ))}
                  {mod.plannedTopics.length > 6 && (
                    <span className="text-[11px] px-2 py-0.5 rounded-md text-slate-500">
                      +{mod.plannedTopics.length - 6} more
                    </span>
                  )}
                </div>
              </div>

              <div className="space-y-3 pt-2 border-t border-slate-800/80">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    ~{mod.estimatedHours} hrs · {mod.difficulty}
                  </span>
                  <span className="font-mono text-slate-200">{pct}% done</span>
                </div>
                <Link
                  to={`/modules/${mod.id}`}
                  className="inline-flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white transition-colors"
                >
                  Open Module
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
