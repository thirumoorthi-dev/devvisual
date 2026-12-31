import { useEffect, useState } from 'react';
import { Power, RefreshCw, RotateCcw } from 'lucide-react';
import { formatTimestamp } from '@devvisual/shared';

interface LifecycleLog {
  id: string;
  kind: 'effect' | 'cleanup' | 'skip';
  message: string;
  time: string;
}

interface ReactUseEffectDemoProps {
  onTriggerStepSequence?: () => void;
}

export function ReactUseEffectDemo({
  onTriggerStepSequence,
}: ReactUseEffectDemoProps) {
  const [mounted, setMounted] = useState(true);
  const [userId, setUserId] = useState(1);
  const [themeTicks, setThemeTicks] = useState(0);
  const [logs, setLogs] = useState<LifecycleLog[]>([]);

  const pushLog = (kind: LifecycleLog['kind'], message: string) => {
    setLogs((prev) =>
      [
        {
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          kind,
          message,
          time: formatTimestamp(),
        },
        ...prev,
      ].slice(0, 14)
    );
  };

  useEffect(() => {
    if (!mounted) return;
    pushLog('effect', `useEffect ran -> subscribed to userId #${userId}`);
    return () => {
      pushLog('cleanup', `cleanup ran -> unsubscribed from userId #${userId}`);
    };
  }, [mounted, userId]);

  const handleUnrelatedRender = () => {
    setThemeTicks((t) => t + 1);
    pushLog('skip', 'Unrelated state updated -> useEffect skipped (userId unchanged)');
  };

  return (
    <div className="grid gap-5 lg:grid-cols-12">
      <div className="lg:col-span-6 rounded-xl border border-slate-800 bg-surface-900 p-5 space-y-4">
        <div className="flex items-center justify-between">
          <div className="text-sm font-semibold text-white">
            Live Lifecycle Controls
          </div>
          <button
            onClick={() => setLogs([])}
            className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-white"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Clear log
          </button>
        </div>

        <div className="rounded-xl border border-slate-800 bg-surface-950 p-4 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-400">Component Status:</span>
            <span
              className={`font-semibold ${
                mounted ? 'text-emerald-400' : 'text-rose-400'
              }`}
            >
              {mounted ? 'MOUNTED' : 'UNMOUNTED'}
            </span>
          </div>
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-400">Dependency [userId]:</span>
            <span className="font-mono text-cyan-300 font-bold">#{userId}</span>
          </div>
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-400">Unrelated state renders:</span>
            <span className="font-mono text-slate-300">{themeTicks}</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => {
              setUserId((id) => id + 1);
              onTriggerStepSequence?.();
            }}
            disabled={!mounted}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-violet-600 hover:bg-violet-500 text-xs font-semibold text-white disabled:opacity-40"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Change userId ({userId} → {userId + 1})
          </button>

          <button
            onClick={handleUnrelatedRender}
            disabled={!mounted}
            className="px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-200 disabled:opacity-40"
          >
            Trigger Unrelated Re-render
          </button>

          <button
            onClick={() => {
              setMounted((m) => !m);
              onTriggerStepSequence?.();
            }}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold border ${
              mounted
                ? 'bg-rose-500/15 border-rose-500/30 text-rose-200'
                : 'bg-emerald-500/15 border-emerald-500/30 text-emerald-200'
            }`}
          >
            <Power className="w-3.5 h-3.5" />
            {mounted ? 'Unmount' : 'Mount'}
          </button>
        </div>
      </div>

      <div className="lg:col-span-6 rounded-xl border border-slate-800 bg-surface-900 overflow-hidden">
        <div className="px-4 py-2.5 border-b border-slate-800 bg-surface-850/70 text-xs font-semibold uppercase tracking-wider text-slate-300">
          Real React Effect &amp; Cleanup Log
        </div>
        <div className="max-h-72 overflow-y-auto divide-y divide-slate-800/70">
          {logs.map((entry) => (
            <div
              key={entry.id}
              className="px-4 py-2.5 flex items-center justify-between gap-2 text-xs"
            >
              <span
                className={
                  entry.kind === 'effect'
                    ? 'text-emerald-300'
                    : entry.kind === 'cleanup'
                      ? 'text-amber-300'
                      : 'text-slate-400'
                }
              >
                {entry.message}
              </span>
              <span className="text-[10px] font-mono text-slate-500 shrink-0">
                {entry.time}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
