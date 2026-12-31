import { useState } from 'react';
import { Layers, Moon, Sun } from 'lucide-react';

interface ReactContextDemoProps {
  onTriggerStepSequence?: () => void;
}

export function ReactContextDemo({
  onTriggerStepSequence,
}: ReactContextDemoProps) {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [mode, setMode] = useState<'context' | 'drilling'>('context');

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
    onTriggerStepSequence?.();
  };

  return (
    <div className="rounded-xl border border-slate-800 bg-surface-900 p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-lg border border-slate-800 bg-surface-950 p-1 gap-1">
          <button
            onClick={() => setMode('context')}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold ${
              mode === 'context'
                ? 'bg-violet-600 text-white'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Context API
          </button>
          <button
            onClick={() => setMode('drilling')}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold ${
              mode === 'drilling'
                ? 'bg-rose-600 text-white'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Prop Drilling
          </button>
        </div>

        <button
          onClick={toggleTheme}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-xs font-semibold text-white"
        >
          {theme === 'dark' ? (
            <Moon className="w-3.5 h-3.5" />
          ) : (
            <Sun className="w-3.5 h-3.5" />
          )}
          Toggle Theme ({theme})
        </button>
      </div>

      <div className="space-y-2 font-mono text-xs">
        <div className="rounded-lg border border-violet-500/40 bg-violet-500/10 px-4 py-2.5 text-violet-200">
          &lt;{mode === 'context' ? 'ThemeContext.Provider value="' + theme + '"' : 'App theme="' + theme + '"'}&gt;
        </div>
        <div className="pl-6">
          <div
            className={`rounded-lg border px-4 py-2.5 ${
              mode === 'drilling'
                ? 'border-rose-500/35 bg-rose-500/10 text-rose-200'
                : 'border-slate-800 bg-surface-950 text-slate-400'
            }`}
          >
            <Layers className="inline w-3.5 h-3.5 mr-1.5" />
            {mode === 'drilling'
              ? `<Layout theme="${theme}" /> (forced to pass prop)`
              : '<Layout /> (clean — zero theme prop)'}
          </div>
        </div>
        <div className="pl-12">
          <div
            className={`rounded-lg border px-4 py-2.5 ${
              mode === 'drilling'
                ? 'border-rose-500/35 bg-rose-500/10 text-rose-200'
                : 'border-slate-800 bg-surface-950 text-slate-400'
            }`}
          >
            {mode === 'drilling'
              ? `<Sidebar theme="${theme}" /> (forced to pass prop)`
              : '<Sidebar /> (clean — zero theme prop)'}
          </div>
        </div>
        <div className="pl-16">
          <div
            className={`rounded-lg border px-4 py-3 font-sans text-xs font-semibold flex items-center justify-between ${
              theme === 'dark'
                ? 'border-slate-700 bg-slate-900 text-white'
                : 'border-amber-400 bg-amber-50 text-slate-900'
            }`}
          >
            <span>Deep ThemeButton</span>
            <span className="font-mono text-[11px] opacity-80">
              {mode === 'context' ? `useContext -> "${theme}"` : `props.theme -> "${theme}"`}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
