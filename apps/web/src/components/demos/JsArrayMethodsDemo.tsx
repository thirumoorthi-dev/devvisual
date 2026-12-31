import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';

type MethodMode = 'map' | 'filter' | 'reduce';

const SOURCE_PRESETS = [
  { label: 'Prices', values: [10, 25, 40, 15, 60] },
  { label: 'Scores', values: [42, 78, 91, 55, 84] },
  { label: 'Small', values: [1, 2, 3, 4] },
];

interface JsArrayMethodsDemoProps {
  onTriggerStepSequence?: () => void;
}

export function JsArrayMethodsDemo({
  onTriggerStepSequence,
}: JsArrayMethodsDemoProps) {
  const [presetIdx, setPresetIdx] = useState(0);
  const [mode, setMode] = useState<MethodMode>('map');
  const [cursor, setCursor] = useState(0);

  const source = SOURCE_PRESETS[presetIdx].values;
  const completedCount = Math.min(cursor + 1, source.length);
  const processed = source.slice(0, completedCount);

  const mapResult = processed.map((n) => n * 2);
  const filterResult = processed.filter((n) => n >= 20);
  const reduceSteps = processed.reduce<number[]>((acc, n) => {
    const prev = acc.length === 0 ? 0 : acc[acc.length - 1];
    acc.push(prev + n);
    return acc;
  }, []);
  const currentReduceTotal = reduceSteps[reduceSteps.length - 1] ?? 0;

  const activeValue = source[cursor];
  const prevAcc = cursor === 0 ? 0 : reduceSteps[cursor - 1] ?? 0;

  const stepTo = (next: number) => {
    setCursor(Math.max(0, Math.min(source.length - 1, next)));
    onTriggerStepSequence?.();
  };

  const resetWith = (nextMode: MethodMode, nextPreset = presetIdx) => {
    setMode(nextMode);
    setPresetIdx(nextPreset);
    setCursor(0);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-xl border border-slate-800 bg-surface-900 p-1 gap-1">
          {(['map', 'filter', 'reduce'] as MethodMode[]).map((item) => (
            <button
              key={item}
              onClick={() => resetWith(item)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-mono font-semibold transition-colors ${
                mode === item
                  ? 'bg-amber-500/20 text-amber-200 border border-amber-500/30'
                  : 'text-slate-400 hover:text-white border border-transparent'
              }`}
            >
              .{item}()
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[11px] text-slate-400">Dataset:</span>
          {SOURCE_PRESETS.map((preset, idx) => (
            <button
              key={preset.label}
              onClick={() => resetWith(mode, idx)}
              className={`px-2.5 py-1 rounded-md text-xs font-medium border transition-colors ${
                presetIdx === idx
                  ? 'bg-violet-500/15 border-violet-500/30 text-violet-200'
                  : 'bg-surface-900 border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-slate-800 bg-surface-900 p-5 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="font-mono text-xs text-cyan-300 bg-surface-950 border border-slate-800 rounded-lg px-3 py-1.5">
            {mode === 'map' && 'arr.map((n) => n * 2)'}
            {mode === 'filter' && 'arr.filter((n) => n >= 20)'}
            {mode === 'reduce' && 'arr.reduce((sum, n) => sum + n, 0)'}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => stepTo(cursor - 1)}
              disabled={cursor === 0}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-800 text-xs font-medium text-slate-200 disabled:opacity-40"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              Prev
            </button>
            <span className="text-xs font-mono text-slate-400 px-2">
              idx {cursor} / {source.length - 1}
            </span>
            <button
              onClick={() => stepTo(cursor + 1)}
              disabled={cursor === source.length - 1}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-xs font-semibold text-white disabled:opacity-40"
            >
              Next Item
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => stepTo(0)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
              title="Restart"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-11 items-center">
          <div className="md:col-span-4 space-y-2">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Original Array (Immutable)
            </div>
            <div className="flex flex-wrap gap-2">
              {source.map((val, idx) => {
                const isActive = idx === cursor;
                const isDone = idx < cursor;
                return (
                  <button
                    key={`${val}-${idx}`}
                    onClick={() => stepTo(idx)}
                    className={`w-12 h-12 rounded-xl font-mono text-sm font-bold border transition-all ${
                      isActive
                        ? 'bg-amber-500/20 border-amber-400 text-amber-200 scale-105 shadow-lg shadow-amber-500/20'
                        : isDone
                          ? 'bg-surface-850 border-slate-700 text-slate-300'
                          : 'bg-surface-950 border-slate-800 text-slate-500'
                    }`}
                  >
                    {val}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="md:col-span-3 flex flex-col items-center gap-2 rounded-xl border border-slate-800 bg-surface-950 p-3.5 text-center">
            <ArrowRight className="w-4 h-4 text-amber-400" />
            <div className="text-[11px] uppercase tracking-wider font-semibold text-slate-400">
              Callback Step
            </div>
            <div className="font-mono text-xs text-white">
              {mode === 'map' && `${activeValue} * 2 = ${activeValue * 2}`}
              {mode === 'filter' &&
                `${activeValue} >= 20 → ${activeValue >= 20 ? 'KEEP' : 'SKIP'}`}
              {mode === 'reduce' &&
                `${prevAcc} + ${activeValue} = ${prevAcc + activeValue}`}
            </div>
          </div>

          <div className="md:col-span-4 space-y-2">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
              {mode === 'reduce' ? 'Accumulator Output' : 'New Returned Array'}
            </div>
            {mode === 'reduce' ? (
              <motion.div
                key={currentReduceTotal}
                initial={{ scale: 0.9, opacity: 0.5 }}
                animate={{ scale: 1, opacity: 1 }}
                className="rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-4 text-center"
              >
                <div className="text-3xl font-extrabold font-mono text-emerald-300">
                  {currentReduceTotal}
                </div>
                <div className="text-[11px] text-slate-400 mt-1">
                  Running total after {completedCount} item(s)
                </div>
              </motion.div>
            ) : (
              <div className="flex flex-wrap gap-2 min-h-[48px] items-center">
                {(mode === 'map' ? mapResult : filterResult).length === 0 ? (
                  <span className="text-xs font-mono text-slate-500">[ ] (empty so far)</span>
                ) : (
                  (mode === 'map' ? mapResult : filterResult).map((val, idx) => (
                    <motion.div
                      key={`${mode}-${val}-${idx}`}
                      initial={{ scale: 0.75, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="w-12 h-12 rounded-xl font-mono text-sm font-bold border border-emerald-500/40 bg-emerald-500/15 text-emerald-200 flex items-center justify-center"
                    >
                      {val}
                    </motion.div>
                  ))
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
