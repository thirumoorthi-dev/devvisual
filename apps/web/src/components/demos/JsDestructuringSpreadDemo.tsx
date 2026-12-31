import { useState } from 'react';
import { CheckCircle2, Copy, XCircle } from 'lucide-react';

interface JsDestructuringSpreadDemoProps {
  onTriggerStepSequence?: () => void;
}

export function JsDestructuringSpreadDemo({
  onTriggerStepSequence,
}: JsDestructuringSpreadDemoProps) {
  const [role, setRole] = useState('Junior Dev');
  const [mode, setMode] = useState<'spread' | 'mutate'>('spread');

  const isSpread = mode === 'spread';

  return (
    <div className="rounded-xl border border-slate-800 bg-surface-900 p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-lg border border-slate-800 bg-surface-950 p-1 gap-1">
          <button
            onClick={() => {
              setMode('spread');
              onTriggerStepSequence?.();
            }}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold ${
              isSpread ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            Spread (Immutable)
          </button>
          <button
            onClick={() => {
              setMode('mutate');
              onTriggerStepSequence?.();
            }}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold ${
              !isSpread ? 'bg-rose-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            Direct Mutation
          </button>
        </div>

        <select
          value={role}
          onChange={(e) => {
            setRole(e.target.value);
            onTriggerStepSequence?.();
          }}
          className="rounded-lg bg-surface-950 border border-slate-700 px-3 py-1.5 text-xs text-white"
        >
          <option value="Intern">role: Intern</option>
          <option value="Junior Dev">role: Junior Dev</option>
          <option value="Senior Dev">role: Senior Dev</option>
        </select>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-lg border border-slate-800 bg-surface-950 p-4 space-y-2">
          <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Code Executed
          </div>
          <pre className="text-xs font-mono text-cyan-200 overflow-x-auto">
            {isSpread
              ? `const next = { ...user, role: '${role}' };`
              : `user.role = '${role}';\nconst next = user;`}
          </pre>
        </div>

        <div
          className={`rounded-lg border p-4 space-y-2 ${
            isSpread
              ? 'border-emerald-500/35 bg-emerald-500/10'
              : 'border-rose-500/35 bg-rose-500/10'
          }`}
        >
          <div className="flex items-center gap-2 text-xs font-semibold text-white">
            {isSpread ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            ) : (
              <XCircle className="w-4 h-4 text-rose-400" />
            )}
            <Copy className="w-3.5 h-3.5 opacity-60" />
            user === next → {isSpread ? 'false' : 'true'}
          </div>
          <div className="text-xs text-slate-200">
            {isSpread
              ? 'New memory reference (#B2 ≠ #A1) — React & Redux detect the change and re-render.'
              : 'Same memory reference (#A1 === #A1) — React skips re-rendering!'}
          </div>
        </div>
      </div>
    </div>
  );
}
