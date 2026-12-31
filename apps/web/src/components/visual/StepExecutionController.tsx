import { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react';
import { ExecutionStep } from '@devvisual/shared';

interface StepExecutionControllerProps {
  steps: ExecutionStep[];
  currentIndex: number;
  onChangeIndex: (index: number) => void;
}

const SPEED_OPTIONS = [
  { label: '0.75x', ms: 2200 },
  { label: '1x', ms: 1600 },
  { label: '1.5x', ms: 1050 },
  { label: '2x', ms: 700 },
];

export function StepExecutionController({
  steps,
  currentIndex,
  onChangeIndex,
}: StepExecutionControllerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [speedMs, setSpeedMs] = useState(1600);

  const safeIndex = Math.min(Math.max(currentIndex, 0), Math.max(steps.length - 1, 0));
  const step = steps[safeIndex];

  useEffect(() => {
    if (!isPlaying || steps.length <= 1) return;
    const timer = window.setInterval(() => {
      if (safeIndex >= steps.length - 1) {
        setIsPlaying(false);
      } else {
        onChangeIndex(safeIndex + 1);
      }
    }, speedMs);
    return () => window.clearInterval(timer);
  }, [isPlaying, safeIndex, speedMs, steps.length, onChangeIndex]);

  if (!step) return null;

  const progressPct = ((safeIndex + 1) / steps.length) * 100;

  return (
    <div className="rounded-xl border border-slate-800 bg-surface-900 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-slate-800 bg-surface-850/70">
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => {
              setIsPlaying(false);
              onChangeIndex(Math.max(0, safeIndex - 1));
            }}
            disabled={safeIndex === 0}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-slate-800 text-slate-200 hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            Prev
          </button>

          <button
            onClick={() => {
              if (!isPlaying && safeIndex === steps.length - 1) {
                onChangeIndex(0);
              }
              setIsPlaying((prev) => !prev);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-violet-600 text-white hover:bg-violet-500 transition-colors"
          >
            {isPlaying ? (
              <>
                <Pause className="w-3.5 h-3.5" />
                Pause
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5" />
                Play
              </>
            )}
          </button>

          <button
            onClick={() => {
              setIsPlaying(false);
              onChangeIndex(Math.min(steps.length - 1, safeIndex + 1));
            }}
            disabled={safeIndex === steps.length - 1}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-slate-800 text-slate-200 hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            Next
            <ChevronRight className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={() => {
              setIsPlaying(false);
              onChangeIndex(0);
            }}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            title="Restart"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[11px] text-slate-400 font-medium">Speed:</span>
          <div className="inline-flex rounded-lg bg-slate-900 border border-slate-800 p-0.5">
            {SPEED_OPTIONS.map((opt) => (
              <button
                key={opt.label}
                onClick={() => setSpeedMs(opt.ms)}
                className={`px-2 py-1 rounded-md text-[11px] font-medium transition-colors ${
                  speedMs === opt.ms
                    ? 'bg-violet-500/20 text-violet-200'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
          <span className="text-xs font-mono text-slate-400 ml-1">
            {safeIndex + 1}/{steps.length}
          </span>
        </div>
      </div>

      <div className="h-1 bg-slate-800">
        <div
          className="h-full bg-gradient-to-r from-violet-500 to-cyan-400 transition-all duration-300"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      <div className="p-4 grid gap-4 md:grid-cols-5">
        <div className="md:col-span-3 space-y-1.5">
          <div className="text-xs font-semibold text-violet-300 uppercase tracking-wider">
            Active Execution Step
          </div>
          <h4 className="text-sm font-semibold text-white">{step.title}</h4>
          <p className="text-sm text-slate-300 leading-relaxed">
            {step.description}
          </p>
        </div>
        <div className="md:col-span-2 rounded-lg bg-surface-950 border border-slate-800 p-3">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              {step.stateSnapshotLabel}
            </span>
            <span className="text-[10px] font-semibold text-amber-300">
              Step Snapshot
            </span>
          </div>
          <pre className="text-[11px] font-mono text-cyan-200 overflow-x-auto leading-relaxed">
            {JSON.stringify(step.stateSnapshot, null, 2)}
          </pre>
        </div>
      </div>
    </div>
  );
}
