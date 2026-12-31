import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from 'lucide-react';

interface EventLoopFrame {
  title: string;
  explanation: string;
  callStack: string[];
  microtasks: string[];
  macrotasks: string[];
  consoleOut: string[];
}

const FRAMES: EventLoopFrame[] = [
  {
    title: 'Initial state',
    explanation: 'Script is about to execute line 1 on the main thread.',
    callStack: ['<global>'],
    microtasks: [],
    macrotasks: [],
    consoleOut: [],
  },
  {
    title: "console.log('Start')",
    explanation: 'Synchronous call runs immediately on the Call Stack and logs "Start".',
    callStack: ['<global>', "console.log('Start')"],
    microtasks: [],
    macrotasks: [],
    consoleOut: ['Start'],
  },
  {
    title: 'setTimeout(cb, 0)',
    explanation: 'Timer finishes in Web APIs and queues its callback in the Macrotask Queue.',
    callStack: ['<global>', 'setTimeout(0)'],
    microtasks: [],
    macrotasks: ["() => log('Timeout')"],
    consoleOut: ['Start'],
  },
  {
    title: 'Promise.resolve().then(cb)',
    explanation: 'Resolved Promise queues its .then() callback in the Microtask Queue.',
    callStack: ['<global>', 'Promise.then()'],
    microtasks: ["() => log('Promise')"],
    macrotasks: ["() => log('Timeout')"],
    consoleOut: ['Start'],
  },
  {
    title: "console.log('End')",
    explanation: 'Top-level synchronous execution finishes and clears the Call Stack.',
    callStack: ['<global>', "console.log('End')"],
    microtasks: ["() => log('Promise')"],
    macrotasks: ["() => log('Timeout')"],
    consoleOut: ['Start', 'End'],
  },
  {
    title: 'Event Loop drains Microtask',
    explanation: 'Call Stack is empty! Microtasks ALWAYS run before Macrotasks.',
    callStack: ["() => log('Promise')"],
    microtasks: [],
    macrotasks: ["() => log('Timeout')"],
    consoleOut: ['Start', 'End', 'Promise'],
  },
  {
    title: 'Event Loop runs Macrotask',
    explanation: 'Microtask Queue is empty, so setTimeout callback executes last.',
    callStack: ["() => log('Timeout')"],
    microtasks: [],
    macrotasks: [],
    consoleOut: ['Start', 'End', 'Promise', 'Timeout'],
  },
];

interface JsEventLoopDemoProps {
  onTriggerStepSequence?: () => void;
}

export function JsEventLoopDemo({
  onTriggerStepSequence,
}: JsEventLoopDemoProps) {
  const [frameIdx, setFrameIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  const frame = FRAMES[frameIdx];

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setFrameIdx((prev) => {
        if (prev >= FRAMES.length - 1) {
          setPlaying(false);
          return prev;
        }
        onTriggerStepSequence?.();
        return prev + 1;
      });
    }, 1300);
    return () => window.clearInterval(timer);
  }, [playing, onTriggerStepSequence]);

  return (
    <div className="rounded-xl border border-slate-800 bg-surface-900 p-5 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/25">
            Simulated Event Loop
          </span>
          <h4 className="text-sm font-semibold text-white mt-1.5">
            {frameIdx + 1}. {frame.title}
          </h4>
          <p className="text-xs text-slate-300 mt-0.5">{frame.explanation}</p>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={() => {
              setPlaying(false);
              setFrameIdx((i) => Math.max(0, i - 1));
            }}
            disabled={frameIdx === 0}
            className="px-2.5 py-1.5 rounded-lg bg-slate-800 text-xs text-slate-200 disabled:opacity-40"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => {
              if (!playing && frameIdx === FRAMES.length - 1) setFrameIdx(0);
              setPlaying((p) => !p);
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-violet-600 hover:bg-violet-500 text-xs font-semibold text-white"
          >
            {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {playing ? 'Pause' : 'Play'}
          </button>
          <button
            onClick={() => {
              setPlaying(false);
              setFrameIdx((i) => Math.min(FRAMES.length - 1, i + 1));
              onTriggerStepSequence?.();
            }}
            disabled={frameIdx === FRAMES.length - 1}
            className="px-2.5 py-1.5 rounded-lg bg-slate-800 text-xs text-slate-200 disabled:opacity-40"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
          <button
            onClick={() => {
              setPlaying(false);
              setFrameIdx(0);
            }}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-4">
        <div className="rounded-xl border border-violet-500/30 bg-surface-950 p-3 space-y-2">
          <div className="text-[11px] font-bold uppercase tracking-wider text-violet-300">
            Call Stack
          </div>
          {frame.callStack.length === 0 ? (
            <div className="text-xs text-slate-600 font-mono">(empty)</div>
          ) : (
            frame.callStack
              .slice()
              .reverse()
              .map((item) => (
                <div
                  key={item}
                  className="rounded-md bg-violet-500/15 border border-violet-500/30 px-2.5 py-1.5 text-[11px] font-mono text-violet-100"
                >
                  {item}
                </div>
              ))
          )}
        </div>

        <div className="rounded-xl border border-pink-500/30 bg-surface-950 p-3 space-y-2">
          <div className="text-[11px] font-bold uppercase tracking-wider text-pink-300">
            Microtask (1st)
          </div>
          {frame.microtasks.length === 0 ? (
            <div className="text-xs text-slate-600 font-mono">(empty)</div>
          ) : (
            frame.microtasks.map((item) => (
              <div
                key={item}
                className="rounded-md bg-pink-500/15 border border-pink-500/30 px-2.5 py-1.5 text-[11px] font-mono text-pink-100"
              >
                {item}
              </div>
            ))
          )}
        </div>

        <div className="rounded-xl border border-amber-500/30 bg-surface-950 p-3 space-y-2">
          <div className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
            Macrotask (2nd)
          </div>
          {frame.macrotasks.length === 0 ? (
            <div className="text-xs text-slate-600 font-mono">(empty)</div>
          ) : (
            frame.macrotasks.map((item) => (
              <div
                key={item}
                className="rounded-md bg-amber-500/15 border border-amber-500/30 px-2.5 py-1.5 text-[11px] font-mono text-amber-100"
              >
                {item}
              </div>
            ))
          )}
        </div>

        <div className="rounded-xl border border-emerald-500/30 bg-surface-950 p-3 space-y-2">
          <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-300">
            Console Output
          </div>
          {frame.consoleOut.length === 0 ? (
            <div className="text-xs text-slate-600 font-mono">Waiting...</div>
          ) : (
            frame.consoleOut.map((line, i) => (
              <div
                key={`${line}-${i}`}
                className="text-xs font-mono text-emerald-300"
              >
                &gt; {line}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
