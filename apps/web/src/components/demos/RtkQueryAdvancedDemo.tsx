import { useEffect, useState } from 'react';
import { Clock, KeyRound, PauseCircle, PlayCircle, RotateCcw, ShieldCheck, Wand2 } from 'lucide-react';
import { formatTimestamp } from '@devvisual/shared';

interface FlowEvent {
  id: string;
  label: string;
  status: string;
  tone: 'info' | 'warn' | 'success';
  time: string;
}

const RAW_SERVER_JSON = {
  order_id: 'ORD-1042',
  customer_name: 'Ananya Rao',
  total_cents: 14900,
  created_at_iso: '2026-12-31T08:15:00Z',
};

const TRANSFORMED_UI_MODEL = {
  id: 'ORD-1042',
  customer: 'Ananya Rao',
  totalFormatted: '$149.00',
  dateLabel: '31 Dec 2026',
};

interface RtkQueryAdvancedDemoProps {
  onTriggerStepSequence?: () => void;
}

export function RtkQueryAdvancedDemo({
  onTriggerStepSequence,
}: RtkQueryAdvancedDemoProps) {
  const [skipEnabled, setSkipEnabled] = useState(false);
  const [pollingMs, setPollingMs] = useState<number>(0);
  const [useTransform, setUseTransform] = useState(true);
  const [events, setEvents] = useState<FlowEvent[]>([]);
  const [pollCount, setPollCount] = useState(0);
  const [refreshRunning, setRefreshRunning] = useState(false);

  const pushEvent = (
    label: string,
    status: string,
    tone: FlowEvent['tone']
  ) => {
    setEvents((prev) =>
      [
        {
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          label,
          status,
          tone,
          time: formatTimestamp(),
        },
        ...prev,
      ].slice(0, 12)
    );
  };

  useEffect(() => {
    if (skipEnabled || pollingMs === 0) return;
    const timer = window.setInterval(() => {
      setPollCount((c) => c + 1);
      pushEvent('POLL GET /api/orders', '200 OK', 'info');
      onTriggerStepSequence?.();
    }, pollingMs);
    return () => window.clearInterval(timer);
  }, [skipEnabled, pollingMs, onTriggerStepSequence]);

  const simulateTokenRefresh = () => {
    if (skipEnabled) {
      pushEvent('GET /api/orders skipped', 'SKIPPED', 'warn');
      return;
    }
    setRefreshRunning(true);
    pushEvent('GET /api/orders (expired JWT)', '401', 'warn');
    onTriggerStepSequence?.();

    window.setTimeout(() => {
      pushEvent('POST /api/auth/refresh', '200 New JWT', 'info');
      onTriggerStepSequence?.();
    }, 650);

    window.setTimeout(() => {
      pushEvent('RETRY GET /api/orders (new JWT)', '200 OK', 'success');
      setRefreshRunning(false);
      onTriggerStepSequence?.();
    }, 1350);
  };

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-amber-500/25 bg-amber-500/10 px-4 py-2.5 text-xs text-amber-200">
        <strong>Simulated Production Patterns:</strong> Toggle <code className="font-mono">skip</code>, <code className="font-mono">pollingInterval</code>, <code className="font-mono">transformResponse</code>, and watch the 401 → refresh → retry interceptor flow.
      </div>

      <div className="grid gap-4 lg:grid-cols-12">
        <div className="lg:col-span-6 space-y-4">
          <div className="rounded-xl border border-slate-800 bg-surface-900 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-semibold text-white">
                {skipEnabled ? (
                  <PauseCircle className="w-4 h-4 text-amber-400" />
                ) : (
                  <PlayCircle className="w-4 h-4 text-emerald-400" />
                )}
                Conditional Fetching (skip)
              </div>
              <button
                onClick={() => {
                  const next = !skipEnabled;
                  setSkipEnabled(next);
                  pushEvent(
                    next ? 'Hook paused (skip: true)' : 'Hook resumed (skip: false)',
                    next ? 'SKIPPED' : 'ACTIVE',
                    next ? 'warn' : 'success'
                  );
                }}
                className={`px-3 py-1 rounded-md text-xs font-semibold border ${
                  skipEnabled
                    ? 'bg-amber-500/20 text-amber-200 border-amber-500/30'
                    : 'bg-emerald-500/15 text-emerald-200 border-emerald-500/30'
                }`}
              >
                skip: {String(skipEnabled)}
              </button>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-slate-800">
              <div className="flex items-center gap-2 text-xs font-semibold text-white">
                <Clock className="w-4 h-4 text-cyan-400" />
                Background Polling ({pollCount} ticks)
              </div>
              <select
                value={pollingMs}
                onChange={(e) => setPollingMs(Number(e.target.value))}
                className="rounded-md bg-surface-950 border border-slate-700 px-2.5 py-1 text-xs text-white"
              >
                <option value={0}>Off</option>
                <option value={3000}>Every 3s</option>
                <option value={5000}>Every 5s</option>
              </select>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-slate-800">
              <div className="flex items-center gap-2 text-xs font-semibold text-white">
                <Wand2 className="w-4 h-4 text-violet-400" />
                transformResponse()
              </div>
              <button
                onClick={() => setUseTransform((v) => !v)}
                className={`px-3 py-1 rounded-md text-xs font-semibold border ${
                  useTransform
                    ? 'bg-violet-500/20 text-violet-200 border-violet-500/30'
                    : 'bg-slate-800 text-slate-300 border-slate-700'
                }`}
              >
                {useTransform ? 'ON (UI Model)' : 'OFF (Raw DTO)'}
              </button>
            </div>

            <div className="pt-3 border-t border-slate-800 flex flex-wrap gap-2">
              <button
                disabled={refreshRunning}
                onClick={simulateTokenRefresh}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-violet-600 hover:bg-violet-500 text-xs font-semibold text-white disabled:opacity-50"
              >
                <KeyRound className="w-3.5 h-3.5" />
                {refreshRunning
                  ? 'Refreshing JWT...'
                  : 'Simulate Expired Token (401 → Refresh → Retry)'}
              </button>
              <button
                onClick={() => {
                  setEvents([]);
                  setPollCount(0);
                }}
                className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300"
                title="Clear trace"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="rounded-xl border border-slate-800 bg-surface-900 p-4 space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                Cached Payload Preview
              </span>
              <span className="font-mono text-[10px] text-violet-300">
                {useTransform ? 'Transformed' : 'Raw Backend JSON'}
              </span>
            </div>
            <pre className="rounded-lg bg-surface-950 border border-slate-800 p-3 text-xs font-mono text-cyan-200 overflow-x-auto">
              {JSON.stringify(
                useTransform ? TRANSFORMED_UI_MODEL : RAW_SERVER_JSON,
                null,
                2
              )}
            </pre>
          </div>
        </div>

        <div className="lg:col-span-6 rounded-xl border border-slate-800 bg-surface-900 overflow-hidden flex flex-col">
          <div className="px-4 py-2.5 border-b border-slate-800 bg-surface-850/70 text-xs font-semibold uppercase tracking-wider text-slate-300">
            Simulated Interceptor &amp; Polling Trace
          </div>
          <div className="flex-1 max-h-[340px] overflow-y-auto divide-y divide-slate-800/70">
            {events.length === 0 ? (
              <div className="p-8 text-center text-xs text-slate-500">
                Trigger the 401 token refresh flow, enable polling, or toggle skip to watch events here.
              </div>
            ) : (
              events.map((ev) => (
                <div
                  key={ev.id}
                  className="px-4 py-3 flex items-center justify-between gap-2 text-xs"
                >
                  <span className="font-mono text-slate-200 truncate">
                    {ev.label}
                  </span>
                  <div className="flex items-center gap-2 shrink-0">
                    <span
                      className={`font-mono text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        ev.tone === 'success'
                          ? 'bg-emerald-500/15 text-emerald-300'
                          : ev.tone === 'warn'
                            ? 'bg-amber-500/15 text-amber-300'
                            : 'bg-cyan-500/15 text-cyan-300'
                      }`}
                    >
                      {ev.status}
                    </span>
                    <span className="text-[10px] font-mono text-slate-500">
                      {ev.time}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
