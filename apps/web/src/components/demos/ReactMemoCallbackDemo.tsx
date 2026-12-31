import { memo, useCallback, useMemo, useRef, useState } from 'react';
import { Cpu, Moon, Sun } from 'lucide-react';

const ITEMS = ['React', 'Redux Toolkit', 'RTK Query', 'TypeScript', 'React Native', 'PostgreSQL'];

const ChildButton = memo(function ChildButton({
  onSelect,
  label,
}: {
  onSelect: () => void;
  label: string;
}) {
  const rendersRef = useRef(0);
  rendersRef.current += 1;

  return (
    <button
      onClick={onSelect}
      className="w-full rounded-lg border border-slate-700 bg-surface-950 px-3 py-2 text-xs text-slate-200 flex items-center justify-between hover:border-cyan-500/40"
    >
      <span>{label}</span>
      <span className="font-mono text-[10px] text-cyan-300">
        child renders: {rendersRef.current}
      </span>
    </button>
  );
});

interface ReactMemoCallbackDemoProps {
  onTriggerStepSequence?: () => void;
}

export function ReactMemoCallbackDemo({
  onTriggerStepSequence,
}: ReactMemoCallbackDemoProps) {
  const [query, setQuery] = useState('');
  const [darkCard, setDarkCard] = useState(true);
  const [useMemoEnabled, setUseMemoEnabled] = useState(true);
  const computeCountRef = useRef(0);

  const filteredItems = useMemo(() => {
    computeCountRef.current += 1;
    return ITEMS.filter((item) =>
      item.toLowerCase().includes(query.trim().toLowerCase())
    );
  }, [query, useMemoEnabled ? 0 : darkCard]);

  const stableHandler = useCallback(() => {
    onTriggerStepSequence?.();
  }, [onTriggerStepSequence]);

  return (
    <div className="rounded-xl border border-slate-800 bg-surface-900 p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-lg border border-slate-800 bg-surface-950 p-1 gap-1">
          <button
            onClick={() => setUseMemoEnabled(true)}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold ${
              useMemoEnabled
                ? 'bg-emerald-600 text-white'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            useMemo ON
          </button>
          <button
            onClick={() => setUseMemoEnabled(false)}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold ${
              !useMemoEnabled
                ? 'bg-rose-600 text-white'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            useMemo OFF
          </button>
        </div>

        <button
          onClick={() => {
            setDarkCard((d) => !d);
            onTriggerStepSequence?.();
          }}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-violet-600 hover:bg-violet-500 text-xs font-semibold text-white"
        >
          {darkCard ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
          Toggle Unrelated Theme
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-3">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter topics (dependency [query])..."
            className="w-full rounded-lg border border-slate-700 bg-surface-950 px-3.5 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
          />
          <div className="flex flex-wrap gap-1.5">
            {filteredItems.map((item) => (
              <span
                key={item}
                className="text-[11px] px-2.5 py-1 rounded-md bg-surface-850 border border-slate-800 text-slate-200"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <div className="rounded-lg border border-slate-800 bg-surface-950 p-3 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs text-slate-300">
              <Cpu className="w-4 h-4 text-amber-400" />
              Expensive Filter Runs:
            </span>
            <span className="text-lg font-extrabold font-mono text-amber-300">
              {computeCountRef.current}
            </span>
          </div>

          <ChildButton
            label="Memoized Child (useCallback)"
            onSelect={stableHandler}
          />
          <p className="text-[11px] text-slate-400 leading-relaxed">
            With <strong>useMemo ON</strong>, toggling the unrelated theme leaves the filter calculation count unchanged.
          </p>
        </div>
      </div>
    </div>
  );
}
