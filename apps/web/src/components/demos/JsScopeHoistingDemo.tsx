import { useState } from 'react';
import { AlertTriangle, CheckCircle2, Lock } from 'lucide-react';

type Keyword = 'var' | 'let' | 'const';

interface JsScopeHoistingDemoProps {
  onTriggerStepSequence?: () => void;
}

export function JsScopeHoistingDemo({
  onTriggerStepSequence,
}: JsScopeHoistingDemoProps) {
  const [keyword, setKeyword] = useState<Keyword>('const');

  const behavior = {
    var: {
      scope: 'Function / Global Scope (leaks out of if blocks)',
      hoist: 'Initialized as undefined (no error if read early)',
      reassign: 'Yes — can be reassigned & redeclared',
      tone: 'warn',
    },
    let: {
      scope: 'Block Scope (locked inside { })',
      hoist: 'Temporal Dead Zone (ReferenceError if read early)',
      reassign: 'Yes — can be reassigned, cannot redeclare in same block',
      tone: 'info',
    },
    const: {
      scope: 'Block Scope (locked inside { })',
      hoist: 'Temporal Dead Zone (ReferenceError if read early)',
      reassign: 'No — binding cannot be reassigned (recommended default)',
      tone: 'success',
    },
  }[keyword];

  return (
    <div className="rounded-xl border border-slate-800 bg-surface-900 p-5 space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        {(['const', 'let', 'var'] as Keyword[]).map((kw) => (
          <button
            key={kw}
            onClick={() => {
              setKeyword(kw);
              onTriggerStepSequence?.();
            }}
            className={`px-4 py-2 rounded-lg font-mono text-xs font-bold border transition-colors ${
              keyword === kw
                ? kw === 'var'
                  ? 'bg-amber-500/20 border-amber-500/40 text-amber-200'
                  : 'bg-emerald-500/20 border-emerald-500/40 text-emerald-200'
                : 'bg-surface-950 border-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            {kw}
          </button>
        ))}
      </div>

      <div className="grid gap-3 md:grid-cols-3">
        <div className="rounded-lg border border-slate-800 bg-surface-950 p-3.5 space-y-1">
          <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Scope Boundary
          </div>
          <div className="text-xs text-slate-200 flex items-start gap-1.5">
            <Lock className="w-3.5 h-3.5 shrink-0 mt-0.5 text-cyan-400" />
            {behavior.scope}
          </div>
        </div>

        <div className="rounded-lg border border-slate-800 bg-surface-950 p-3.5 space-y-1">
          <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Read Before Declaration
          </div>
          <div className="text-xs text-slate-200 flex items-start gap-1.5">
            {keyword === 'var' ? (
              <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5 text-amber-400" />
            ) : (
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5 text-emerald-400" />
            )}
            {behavior.hoist}
          </div>
        </div>

        <div className="rounded-lg border border-slate-800 bg-surface-950 p-3.5 space-y-1">
          <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Reassignment
          </div>
          <div className="text-xs text-slate-200">{behavior.reassign}</div>
        </div>
      </div>

      <pre className="rounded-lg border border-slate-800 bg-surface-950 p-4 text-xs font-mono text-slate-200 overflow-x-auto">
{`if (true) {
  ${keyword} value = 'inside block';
}
console.log(value);  // -> ${
  keyword === 'var'
    ? '"inside block" (LEAKED!)'
    : 'ReferenceError: value is not defined (SAFE!)'
}`}
      </pre>
    </div>
  );
}
