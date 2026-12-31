import { useState } from 'react';
import { Backpack, Plus, RotateCcw } from 'lucide-react';

interface JsClosuresDemoProps {
  onTriggerStepSequence?: () => void;
}

export function JsClosuresDemo({ onTriggerStepSequence }: JsClosuresDemoProps) {
  const [counterA, setCounterA] = useState(0);
  const [counterB, setCounterB] = useState(10);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <span className="text-xs text-slate-400">
          Each counter keeps its own private lexical backpack in memory:
        </span>
        <button
          onClick={() => {
            setCounterA(0);
            setCounterB(10);
          }}
          className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-white"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-violet-500/35 bg-surface-900 p-5 space-y-3">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs font-bold text-violet-300">
              counterA = makeCounter(0)
            </span>
            <Backpack className="w-4 h-4 text-violet-400" />
          </div>
          <div className="rounded-lg bg-surface-950 border border-slate-800 p-3 font-mono text-xs text-slate-300">
            backpack: {'{'} count: <span className="text-emerald-300 font-bold">{counterA}</span> {'}'}
          </div>
          <button
            onClick={() => {
              setCounterA((c) => c + 1);
              onTriggerStepSequence?.();
            }}
            className="w-full inline-flex items-center justify-center gap-1.5 py-2 rounded-lg bg-violet-600 hover:bg-violet-500 text-xs font-semibold text-white"
          >
            <Plus className="w-3.5 h-3.5" />
            Call counterA()
          </button>
        </div>

        <div className="rounded-xl border border-cyan-500/35 bg-surface-900 p-5 space-y-3">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs font-bold text-cyan-300">
              counterB = makeCounter(10)
            </span>
            <Backpack className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="rounded-lg bg-surface-950 border border-slate-800 p-3 font-mono text-xs text-slate-300">
            backpack: {'{'} count: <span className="text-emerald-300 font-bold">{counterB}</span> {'}'}
          </div>
          <button
            onClick={() => {
              setCounterB((c) => c + 1);
              onTriggerStepSequence?.();
            }}
            className="w-full inline-flex items-center justify-center gap-1.5 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-xs font-semibold text-white"
          >
            <Plus className="w-3.5 h-3.5" />
            Call counterB()
          </button>
        </div>
      </div>
    </div>
  );
}
