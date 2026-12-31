import { Link } from 'react-router-dom';
import { ArrowRight, Bookmark } from 'lucide-react';
import { LESSONS } from '@devvisual/shared';
import { useAppSelector } from '../store/hooks';

export function BookmarksPage() {
  const bookmarks = useAppSelector((state) => state.progress.bookmarks);
  const bookmarkedLessons = LESSONS.filter((l) => bookmarks.includes(l.id));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Bookmarked Lessons</h1>
        <p className="text-sm text-slate-400 mt-1">
          Quickly return to concepts you want to review again.
        </p>
      </div>

      {bookmarkedLessons.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-800 bg-surface-900/50 p-10 text-center space-y-2">
          <Bookmark className="w-8 h-8 text-slate-600 mx-auto" />
          <div className="text-sm font-semibold text-slate-300">
            No bookmarks yet
          </div>
          <p className="text-xs text-slate-500">
            Open any lesson and click the Bookmark button to save it here.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {bookmarkedLessons.map((lesson) => (
            <Link
              key={lesson.id}
              to={`/lessons/${lesson.slug}`}
              className="rounded-xl border border-slate-800 bg-surface-900 hover:border-violet-500/40 p-5 space-y-2 transition-colors"
            >
              <h2 className="text-base font-semibold text-white">
                {lesson.title}
              </h2>
              <p className="text-xs text-slate-400 leading-relaxed">
                {lesson.summary}
              </p>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-300 pt-1">
                Continue reading
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
