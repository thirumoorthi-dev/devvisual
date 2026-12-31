import { useState } from 'react';
import { Trash2 } from 'lucide-react';
import { useAppDispatch } from '../store/hooks';
import { resetAllProgress } from '../store/progressSlice';

export function SettingsPage() {
  const dispatch = useAppDispatch();
  const [resetDone, setResetDone] = useState(false);

  const handleReset = () => {
    dispatch(resetAllProgress());
    setResetDone(true);
    setTimeout(() => setResetDone(false), 2500);
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-white">Settings</h1>
        <p className="text-sm text-slate-400 mt-1">
          Manage your local learning persistence and workspace preferences.
        </p>
      </div>

      <div className="rounded-xl border border-slate-800 bg-surface-900 p-5 space-y-3">
        <h2 className="text-sm font-semibold text-white">Local Persistence</h2>
        <p className="text-xs text-slate-400 leading-relaxed">
          DevVisual Milestone 1 stores your completed lessons, quiz scores, bookmarks, and streak in browser <code className="font-mono text-slate-200">localStorage</code>. No authentication or backend database is required.
        </p>
        <div className="pt-2 flex items-center gap-3">
          <button
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-rose-600/20 hover:bg-rose-600/30 border border-rose-500/30 text-rose-200 transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Reset All Progress
          </button>
          {resetDone && (
            <span className="text-xs font-medium text-emerald-400">
              Progress cleared.
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
