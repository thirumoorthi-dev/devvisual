import { Database, Radio } from 'lucide-react';

interface StateInspectorProps {
  title: string;
  data: unknown;
  isSimulation?: boolean;
  badgeText?: string;
}

export function StateInspector({
  title,
  data,
  isSimulation = false,
  badgeText,
}: StateInspectorProps) {
  return (
    <div className="rounded-xl border border-slate-800 bg-surface-900/90 overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-slate-800 bg-surface-850/80">
        <div className="flex items-center gap-2">
          <Database className="w-4 h-4 text-violet-400" />
          <span className="text-xs font-semibold tracking-wide text-slate-200 uppercase">
            {title}
          </span>
        </div>
        <div className="flex items-center gap-2">
          {badgeText && (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 text-[11px] font-medium text-emerald-300">
              <Radio className="w-3 h-3" />
              {badgeText}
            </span>
          )}
          <span
            className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider border ${
              isSimulation
                ? 'bg-amber-500/10 text-amber-300 border-amber-500/25'
                : 'bg-violet-500/10 text-violet-300 border-violet-500/25'
            }`}
          >
            {isSimulation ? 'Simulated' : 'Live Store'}
          </span>
        </div>
      </div>
      <pre className="p-4 text-xs font-mono text-slate-200 overflow-x-auto max-h-72 leading-relaxed">
        {JSON.stringify(data, null, 2)}
      </pre>
    </div>
  );
}
