import { Link } from 'react-router-dom';
import { ArrowRight, Trophy } from 'lucide-react';
import { getAllQuizzes, LESSONS } from '@devvisual/shared';
import { useAppSelector } from '../store/hooks';

export function QuizzesPage() {
  const progress = useAppSelector((state) => state.progress);
  const quizzes = getAllQuizzes(LESSONS);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Quizzes & Assessments</h1>
        <p className="text-sm text-slate-400 mt-1">
          Test your understanding of how Redux Toolkit and RTK Query work internally.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {quizzes.map((item) => {
          const entry = progress.lessons[item.lessonId];
          return (
            <div
              key={item.lessonId}
              className="rounded-xl border border-slate-800 bg-surface-900 p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Trophy className="w-5 h-5 text-amber-400" />
                  <span className="text-xs font-mono text-slate-400">
                    {item.questions.length} questions
                  </span>
                </div>
                <h2 className="text-base font-semibold text-white">
                  {item.lessonTitle}
                </h2>
                {typeof entry?.quizScore === 'number' ? (
                  <div className="text-xs font-semibold text-emerald-400">
                    Last score: {entry.quizScore}/{entry.quizTotal}
                  </div>
                ) : (
                  <div className="text-xs text-slate-400">Not attempted yet</div>
                )}
              </div>

              <Link
                to={`/lessons/${item.lessonSlug}#quiz`}
                className="inline-flex items-center justify-center gap-1.5 py-2 rounded-lg bg-violet-600 hover:bg-violet-500 text-xs font-semibold text-white transition-colors"
              >
                Take Quiz
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}
