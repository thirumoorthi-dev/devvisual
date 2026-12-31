import { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, Heart, RotateCcw, Sparkles } from 'lucide-react';

interface ReactUseStateDemoProps {
  onTriggerStepSequence?: () => void;
}

export function ReactUseStateDemo({
  onTriggerStepSequence,
}: ReactUseStateDemoProps) {
  const [likes, setLikes] = useState(0);
  const [renderCount, setRenderCount] = useState(1);
  const [plainVarCount, setPlainVarCount] = useState(0);
  const [lastHighlight, setLastHighlight] = useState<'none' | 'likes' | 'plain'>(
    'none'
  );

  const handleStateClick = () => {
    setLikes((prev) => prev + 1);
    setRenderCount((prev) => prev + 1);
    setLastHighlight('likes');
    onTriggerStepSequence?.();
  };

  const handlePlainClick = () => {
    setPlainVarCount((prev) => prev + 1);
    setLastHighlight('plain');
  };

  const handleReset = () => {
    setLikes(0);
    setRenderCount(1);
    setPlainVarCount(0);
    setLastHighlight('none');
  };

  return (
    <div className="grid gap-5 lg:grid-cols-12">
      <div className="lg:col-span-6 rounded-xl border border-slate-800 bg-surface-900 p-5 space-y-4">
        <div className="flex items-center justify-between">
          <div className="text-sm font-semibold text-white">
            Compare setState() vs Plain Variable
          </div>
          <button
            onClick={handleReset}
            className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-white"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-cyan-500/30 bg-surface-950 p-4 space-y-3 text-center">
            <div className="text-[11px] font-mono text-cyan-300">
              useState(0)
            </div>
            <motion.div
              key={likes}
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              className="text-4xl font-extrabold font-mono text-white"
            >
              {likes}
            </motion.div>
            <button
              onClick={handleStateClick}
              className="w-full inline-flex items-center justify-center gap-1.5 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-xs font-semibold text-white"
            >
              <Heart className="w-3.5 h-3.5" />
              setLikes(prev =&gt; prev + 1)
            </button>
          </div>

          <div className="rounded-xl border border-rose-500/30 bg-surface-950 p-4 space-y-3 text-center">
            <div className="text-[11px] font-mono text-rose-300">
              let plain = 0
            </div>
            <div className="text-4xl font-extrabold font-mono text-slate-500">
              0
            </div>
            <button
              onClick={handlePlainClick}
              className="w-full py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200"
            >
              plain += 1 (no re-render)
            </button>
          </div>
        </div>

        {lastHighlight === 'plain' && (
          <div className="flex items-start gap-2 rounded-lg border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-200">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>
              In memory the plain variable changed <strong>{plainVarCount}</strong>{' '}
              time(s), but the UI stayed at <strong>0</strong> because React never knew to re-render.
            </span>
          </div>
        )}

        {lastHighlight === 'likes' && (
          <div className="flex items-start gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs text-emerald-200">
            <Sparkles className="w-4 h-4 shrink-0 mt-0.5" />
            <span>
              React called <code className="font-mono">CounterCard()</code> again (render #{renderCount}) and patched only the count text node.
            </span>
          </div>
        )}
      </div>

      <div className="lg:col-span-6 rounded-xl border border-slate-800 bg-surface-900 p-5 space-y-3">
        <div className="flex items-center justify-between">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-300">
            Reconciliation Tree
          </div>
          <span className="text-[11px] font-mono text-cyan-300">
            Render #{renderCount}
          </span>
        </div>

        <div className="space-y-2 font-mono text-xs">
          <div className="rounded-lg border border-slate-800 bg-surface-950 px-3 py-2 text-slate-400">
            &lt;Header /&gt; —{' '}
            <span className="text-emerald-400">unchanged (skipped)</span>
          </div>
          <div className="rounded-lg border border-violet-500/40 bg-violet-500/10 px-3 py-2 text-violet-200">
            &lt;CounterCard /&gt; — re-evaluated
          </div>
          <div className="pl-6 space-y-2">
            <div className="rounded-lg border border-slate-800 bg-surface-950 px-3 py-2 text-slate-400">
              &lt;h3&gt;Likes:&lt;/h3&gt; —{' '}
              <span className="text-emerald-400">unchanged</span>
            </div>
            <div
              className={`rounded-lg border px-3 py-2 transition-colors ${
                lastHighlight === 'likes'
                  ? 'border-cyan-400 bg-cyan-500/15 text-cyan-100'
                  : 'border-slate-800 bg-surface-950 text-slate-300'
              }`}
            >
              &lt;span&gt;{likes}&lt;/span&gt; —{' '}
              {lastHighlight === 'likes' ? 'DOM PATCHED' : 'initial'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
