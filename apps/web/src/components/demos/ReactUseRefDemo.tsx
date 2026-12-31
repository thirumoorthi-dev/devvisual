import { useRef, useState } from 'react';
import { Focus, MousePointerClick, RefreshCw } from 'lucide-react';

interface ReactUseRefDemoProps {
  onTriggerStepSequence?: () => void;
}

export function ReactUseRefDemo({
  onTriggerStepSequence,
}: ReactUseRefDemoProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const silentCountRef = useRef(0);
  const [renders, setRenders] = useState(1);
  const [revealedRefValue, setRevealedRefValue] = useState(0);

  const handleSilentClick = () => {
    silentCountRef.current += 1;
    onTriggerStepSequence?.();
  };

  const handleForceRender = () => {
    setRenders((r) => r + 1);
    setRevealedRefValue(silentCountRef.current);
    onTriggerStepSequence?.();
  };

  return (
    <div className="grid gap-5 lg:grid-cols-12">
      <div className="lg:col-span-6 rounded-xl border border-slate-800 bg-surface-900 p-5 space-y-4">
        <div className="text-sm font-semibold text-white">
          1. Real DOM Access (inputRef.current.focus())
        </div>
        <div className="flex gap-2">
          <input
            ref={inputRef}
            placeholder="Click Focus Input to jump here..."
            className="flex-1 rounded-lg border border-slate-700 bg-surface-950 px-3.5 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
          />
          <button
            onClick={() => {
              inputRef.current?.focus();
              onTriggerStepSequence?.();
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-xs font-semibold text-white shrink-0"
          >
            <Focus className="w-3.5 h-3.5" />
            Focus Input
          </button>
        </div>
      </div>

      <div className="lg:col-span-6 rounded-xl border border-slate-800 bg-surface-900 p-5 space-y-4">
        <div className="text-sm font-semibold text-white">
          2. Persistent Ref Without Re-rendering
        </div>

        <div className="grid grid-cols-2 gap-3 text-center">
          <div className="rounded-lg bg-surface-950 border border-slate-800 p-3">
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              UI Renders
            </div>
            <div className="text-2xl font-extrabold font-mono text-violet-300 mt-1">
              {renders}
            </div>
          </div>
          <div className="rounded-lg bg-surface-950 border border-slate-800 p-3">
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Last Shown ref.current
            </div>
            <div className="text-2xl font-extrabold font-mono text-amber-300 mt-1">
              {revealedRefValue}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={handleSilentClick}
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-amber-600/20 hover:bg-amber-600/30 border border-amber-500/30 text-xs font-semibold text-amber-200"
          >
            <MousePointerClick className="w-3.5 h-3.5" />
            ref.current++ (No Re-render)
          </button>
          <button
            onClick={handleForceRender}
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-violet-600 hover:bg-violet-500 text-xs font-semibold text-white"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Trigger Re-render &amp; Reveal
          </button>
        </div>
      </div>
    </div>
  );
}
