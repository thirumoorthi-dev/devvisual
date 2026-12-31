import { useState } from 'react';
import { Smartphone } from 'lucide-react';

const MAPPINGS = [
  { web: '<div>', rn: '<View>', note: 'Flexbox container (defaults to column)' },
  { web: '<p> / <span>', rn: '<Text>', note: 'All visible text must be inside Text' },
  { web: '<button>', rn: '<Pressable>', note: 'Touch-friendly press feedback' },
  { web: '<input>', rn: '<TextInput>', note: 'Native keyboard & onChangeText' },
  { web: 'overflow-y: scroll', rn: '<FlatList>', note: 'Virtualized rows for 60fps scrolling' },
];

interface RnFlexboxCompareDemoProps {
  onTriggerStepSequence?: () => void;
}

export function RnFlexboxCompareDemo({
  onTriggerStepSequence,
}: RnFlexboxCompareDemoProps) {
  const [direction, setDirection] = useState<'column' | 'row'>('column');
  const [justify, setJustify] = useState<'flex-start' | 'center' | 'space-between'>(
    'flex-start'
  );
  const [align, setAlign] = useState<'stretch' | 'center' | 'flex-start'>('center');

  return (
    <div className="grid gap-5 lg:grid-cols-12">
      <div className="lg:col-span-6 rounded-xl border border-slate-800 bg-surface-900 p-5 space-y-4">
        <div className="flex items-center gap-2 text-sm font-semibold text-white">
          <Smartphone className="w-4 h-4 text-pink-400" />
          Interactive RN Flexbox Playground
        </div>

        <div className="grid gap-3 sm:grid-cols-3 text-xs">
          <label className="space-y-1">
            <span className="text-slate-400 font-medium">flexDirection</span>
            <select
              value={direction}
              onChange={(e) => {
                setDirection(e.target.value as 'column' | 'row');
                onTriggerStepSequence?.();
              }}
              className="w-full rounded-lg bg-surface-950 border border-slate-700 px-2.5 py-1.5 text-white"
            >
              <option value="column">column (RN default)</option>
              <option value="row">row (Web default)</option>
            </select>
          </label>
          <label className="space-y-1">
            <span className="text-slate-400 font-medium">justifyContent</span>
            <select
              value={justify}
              onChange={(e) => {
                setJustify(
                  e.target.value as 'flex-start' | 'center' | 'space-between'
                );
                onTriggerStepSequence?.();
              }}
              className="w-full rounded-lg bg-surface-950 border border-slate-700 px-2.5 py-1.5 text-white"
            >
              <option value="flex-start">flex-start</option>
              <option value="center">center</option>
              <option value="space-between">space-between</option>
            </select>
          </label>
          <label className="space-y-1">
            <span className="text-slate-400 font-medium">alignItems</span>
            <select
              value={align}
              onChange={(e) => {
                setAlign(e.target.value as 'stretch' | 'center' | 'flex-start');
                onTriggerStepSequence?.();
              }}
              className="w-full rounded-lg bg-surface-950 border border-slate-700 px-2.5 py-1.5 text-white"
            >
              <option value="center">center</option>
              <option value="flex-start">flex-start</option>
              <option value="stretch">stretch</option>
            </select>
          </label>
        </div>

        <div className="mx-auto w-60 h-64 rounded-3xl border-4 border-slate-700 bg-surface-950 p-3 flex flex-col">
          <div className="mx-auto w-16 h-1.5 rounded-full bg-slate-800 mb-2" />
          <div
            className="flex-1 rounded-2xl border border-dashed border-slate-700 p-2 gap-2 flex"
            style={{
              flexDirection: direction,
              justifyContent: justify,
              alignItems: align,
            }}
          >
            <div className="px-3 py-2 rounded-lg bg-pink-500/20 border border-pink-500/40 text-xs font-bold text-pink-200">
              A
            </div>
            <div className="px-3 py-2 rounded-lg bg-violet-500/20 border border-violet-500/40 text-xs font-bold text-violet-200">
              B
            </div>
            <div className="px-3 py-2 rounded-lg bg-cyan-500/20 border border-cyan-500/40 text-xs font-bold text-cyan-200">
              C
            </div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-6 rounded-xl border border-slate-800 bg-surface-900 overflow-hidden">
        <div className="px-4 py-3 border-b border-slate-800 bg-surface-850/70 text-xs font-semibold uppercase tracking-wider text-slate-300">
          React Web vs React Native Map
        </div>
        <div className="divide-y divide-slate-800/70">
          {MAPPINGS.map((row) => (
            <div key={row.web} className="px-4 py-3 space-y-0.5">
              <div className="flex items-center gap-2 font-mono text-xs">
                <span className="text-cyan-300">{row.web}</span>
                <span className="text-slate-500">→</span>
                <span className="text-pink-300 font-bold">{row.rn}</span>
              </div>
              <div className="text-[11px] text-slate-400">{row.note}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
