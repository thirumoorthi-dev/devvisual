import { useState } from 'react';
import { ArrowDown, ArrowUp, Minus, Plus, RotateCcw } from 'lucide-react';

interface ReactPropsLiftingDemoProps {
  onTriggerStepSequence?: () => void;
}

export function ReactPropsLiftingDemo({
  onTriggerStepSequence,
}: ReactPropsLiftingDemoProps) {
  const [sharedCount, setSharedCount] = useState(0);
  const [lastEvent, setLastEvent] = useState('No callback fired yet.');

  const update = (delta: number, label: string) => {
    setSharedCount((prev) => prev + delta);
    setLastEvent(label);
    onTriggerStepSequence?.();
  };

  return (
    <div className="rounded-xl border border-slate-800 bg-surface-900 p-5 space-y-4">
      <div className="rounded-xl border border-violet-500/40 bg-violet-500/10 p-4 text-center space-y-1">
        <div className="text-[11px] font-bold uppercase tracking-wider text-violet-300">
          Parent Component (Owns Shared State)
        </div>
        <div className="text-3xl font-extrabold font-mono text-white">
          count = {sharedCount}
        </div>
        <div className="text-xs text-slate-300">{lastEvent}</div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-amber-500/30 bg-surface-950 p-4 space-y-3">
          <div className="flex items-center justify-between text-xs font-semibold text-amber-300">
            <span>Child A: CounterControls</span>
            <span className="inline-flex items-center gap-1 text-[10px]">
              <ArrowUp className="w-3 h-3" /> calls callback
            </span>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => update(-1, 'Child A called onDecrement() -> Parent updated state')}
              className="flex-1 inline-flex items-center justify-center gap-1 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white"
            >
              <Minus className="w-3.5 h-3.5" />
              -1
            </button>
            <button
              onClick={() => update(1, 'Child A called onIncrement() -> Parent updated state')}
              className="flex-1 inline-flex items-center justify-center gap-1 py-2 rounded-lg bg-amber-600 hover:bg-amber-500 text-xs font-semibold text-white"
            >
              <Plus className="w-3.5 h-3.5" />
              +1
            </button>
            <button
              onClick={() => {
                setSharedCount(0);
                setLastEvent('Child A called onReset() -> Parent reset state to 0');
              }}
              className="px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300"
              title="Reset"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="rounded-xl border border-cyan-500/30 bg-surface-950 p-4 space-y-2 text-center">
          <div className="flex items-center justify-between text-xs font-semibold text-cyan-300">
            <span>Child B: CounterDisplay</span>
            <span className="inline-flex items-center gap-1 text-[10px]">
              <ArrowDown className="w-3 h-3" /> receives prop
            </span>
          </div>
          <div className="text-4xl font-extrabold font-mono text-cyan-200 py-1">
            {sharedCount}
          </div>
          <div className="text-[11px] font-mono text-slate-400">
            props.value = {sharedCount} (read-only)
          </div>
        </div>
      </div>
    </div>
  );
}
