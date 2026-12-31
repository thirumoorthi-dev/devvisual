import { CheckCircle2, Clock, Trophy } from 'lucide-react';
import {
  getModuleCompletionPercent,
  getOverallCompletionStats,
  LEARNING_MODULES,
  LESSONS,
} from '@devvisual/shared';
import { useAppSelector } from '../store/hooks';

export function ProgressPage() {
  const progress = useAppSelector((state) => state.progress);
  const stats = getOverallCompletionStats(LESSONS, progress);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Learning Progress</h1>
        <p className="text-sm text-slate-400 mt-1">
          Locally persisted tracking for completed lessons, quiz scores, and study time.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-800 bg-surface-900 p-5 space-y-1">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 mb-2" />
          <div className="text-2xl font-bold font-mono text-white">
            {stats.percent}%
          </div>
          <div className="text-xs text-slate-400">
            {stats.completedLessons} of {stats.totalLessons} lessons completed
          </div>
        </div>

        <div className="rounded-xl border border-slate-800 bg-surface-900 p-5 space-y-1">
          <Trophy className="w-5 h-5 text-amber-400 mb-2" />
          <div className="text-2xl font-bold font-mono text-white">
            {stats.averageQuizScore}%
          </div>
          <div className="text-xs text-slate-400">Average quiz score</div>
        </div>

        <div className="rounded-xl border border-slate-800 bg-surface-900 p-5 space-y-1">
          <Clock className="w-5 h-5 text-cyan-400 mb-2" />
          <div className="text-2xl font-bold font-mono text-white">
            {progress.totalMinutes} min
          </div>
          <div className="text-xs text-slate-400">Total recorded learning time</div>
        </div>
      </div>

      <div className="rounded-xl border border-slate-800 bg-surface-900 p-5 space-y-4">
        <h2 className="text-base font-semibold text-white">Module Breakdown</h2>
        <div className="space-y-4">
          {LEARNING_MODULES.map((mod) => {
            const pct = getModuleCompletionPercent(LESSONS, mod.id, progress);
            return (
              <div key={mod.id} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-slate-200">{mod.title}</span>
                  <span className="font-mono text-slate-400">{pct}%</span>
                </div>
                <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{ width: `${pct}%`, backgroundColor: mod.color }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
