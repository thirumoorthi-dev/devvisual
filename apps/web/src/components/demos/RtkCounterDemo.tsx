import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Minus, Plus, RotateCcw, Zap } from 'lucide-react';
import {
  clearCounterDemo,
  decrement,
  increment,
  incrementByAmount,
  resetCounter,
} from '../../store/counterDemoSlice';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { StateInspector } from '../common/StateInspector';

interface RtkCounterDemoProps {
  onTriggerStepSequence?: () => void;
}

export function RtkCounterDemo({ onTriggerStepSequence }: RtkCounterDemoProps) {
  const dispatch = useAppDispatch();
  const counterState = useAppSelector((state) => state.counterDemo);
  const [pulseAction, setPulseAction] = useState<string | null>(null);

  const runAction = (label: string, fn: () => void) => {
    setPulseAction(label);
    fn();
    onTriggerStepSequence?.();
    window.setTimeout(() => setPulseAction(null), 900);
  };

  return (
    <div className="grid gap-5 lg:grid-cols-12">
      <div className="lg:col-span-6 space-y-4">
        <div className="rounded-xl border border-slate-800 bg-surface-900 p-6 flex flex-col items-center text-center relative overflow-hidden">
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-500/60 to-transparent" />
          <div className="inline-flex items-center gap-1.5 rounded-full bg-violet-500/10 border border-violet-500/20 px-3 py-1 text-[11px] font-medium text-violet-300 mb-4">
            <Zap className="w-3.5 h-3.5" />
            Live React Component (useSelector + useDispatch)
          </div>

          <AnimatePresence mode="popLayout">
            <motion.div
              key={counterState.value}
              initial={{ scale: 0.78, opacity: 0.4, y: -6 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 420, damping: 24 }}
              className="text-6xl font-extrabold font-mono text-white tracking-tight my-2"
            >
              {counterState.value}
            </motion.div>
          </AnimatePresence>

          <div className="text-xs text-slate-400 mb-5">
            Render count:{' '}
            <span className="font-mono text-cyan-300 font-semibold">
              {counterState.renderCount}
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <button
              onClick={() =>
                runAction('counter/decrement', () => dispatch(decrement()))
              }
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-sm font-semibold text-white transition-colors"
            >
              <Minus className="w-4 h-4 text-rose-400" />
              Decrement
            </button>

            <button
              onClick={() =>
                runAction('counter/increment', () => dispatch(increment()))
              }
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-violet-600 hover:bg-violet-500 text-sm font-semibold text-white shadow-lg shadow-violet-600/25 transition-colors"
            >
              <Plus className="w-4 h-4" />
              Increment
            </button>

            <button
              onClick={() =>
                runAction('counter/incrementByAmount(5)', () =>
                  dispatch(incrementByAmount(5))
                )
              }
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-cyan-600/20 hover:bg-cyan-600/30 border border-cyan-500/30 text-sm font-semibold text-cyan-200 transition-colors"
            >
              +5 Payload
            </button>

            <button
              onClick={() =>
                runAction('counter/reset', () => dispatch(resetCounter()))
              }
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg bg-slate-800/70 hover:bg-slate-700 text-xs font-medium text-slate-300 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          </div>

          {pulseAction && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-4 text-xs font-mono text-emerald-300 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full"
            >
              Dispatched: {pulseAction}
            </motion.div>
          )}
        </div>

        <div className="rounded-xl border border-slate-800 bg-surface-900 overflow-hidden">
          <div className="flex items-center justify-between px-4 py-2.5 border-b border-slate-800 bg-surface-850/70">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-300">
              Dispatched Action Log
            </span>
            <button
              onClick={() => dispatch(clearCounterDemo())}
              className="text-[11px] text-slate-400 hover:text-white"
            >
              Clear log & reset
            </button>
          </div>
          <div className="max-h-56 overflow-y-auto divide-y divide-slate-800/70">
            {counterState.history.length === 0 ? (
              <div className="p-4 text-xs text-slate-500 text-center">
                Click Increment, Decrement, or +5 to watch real Redux actions appear here.
              </div>
            ) : (
              counterState.history.map((entry) => (
                <div
                  key={entry.id}
                  className="px-4 py-2.5 flex items-center justify-between gap-2 text-xs"
                >
                  <div className="min-w-0">
                    <div className="font-mono font-semibold text-violet-300 truncate">
                      {entry.type}
                      {entry.payload !== undefined ? ` (${String(entry.payload)})` : ''}
                    </div>
                    <div className="text-[11px] text-slate-400">
                      {entry.prevValue} → <span className="text-emerald-300 font-semibold">{entry.nextValue}</span>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono text-slate-500 shrink-0">
                    {entry.timestamp}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      <div className="lg:col-span-6 space-y-4">
        <StateInspector
          title="Redux Store: state.counterDemo"
          badgeText="Live RTK Slice"
          data={{
            value: counterState.value,
            lastActionType: counterState.lastActionType,
            renderCount: counterState.renderCount,
          }}
        />
        <div className="rounded-xl border border-slate-800 bg-surface-900/70 p-4 space-y-2">
          <div className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
            What just happened internally?
          </div>
          <ol className="space-y-1.5 text-xs text-slate-300 list-decimal list-inside leading-relaxed">
            <li>Button click calls <code className="text-violet-300 font-mono">dispatch(action)</code>.</li>
            <li>The slice reducer receives previous state (<span className="font-mono text-slate-100">{counterState.history[0]?.prevValue ?? 0}</span>) and computes the new immutable state via Immer.</li>
            <li>The Redux store commits the new object (<span className="font-mono text-emerald-300">value: {counterState.value}</span>).</li>
            <li><code className="text-cyan-300 font-mono">useSelector</code> detects the change and re-renders this counter card.</li>
          </ol>
        </div>
      </div>
    </div>
  );
}
