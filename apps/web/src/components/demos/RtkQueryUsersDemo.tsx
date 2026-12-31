import { FormEvent, useEffect, useState } from 'react';
import {
  AlertTriangle,
  Database,
  Loader2,
  Pencil,
  Plus,
  RefreshCw,
  RotateCcw,
  Trash2,
  Wifi,
} from 'lucide-react';
import { ApiTraceEntry, MockUser } from '@devvisual/shared';
import {
  resetMockUsersServer,
  setApiSimulatorConfig,
  subscribeApiTraces,
  useCreateUserMutation,
  useDeleteUserMutation,
  useGetUsersQuery,
  useUpdateUserMutation,
  usersDemoApi,
} from '../../store/usersDemoApi';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { StateInspector } from '../common/StateInspector';

interface RtkQueryUsersDemoProps {
  onTriggerStepSequence?: () => void;
}

export function RtkQueryUsersDemo({
  onTriggerStepSequence,
}: RtkQueryUsersDemoProps) {
  const dispatch = useAppDispatch();
  const [traces, setTraces] = useState<ApiTraceEntry[]>([]);
  const [latencyMs, setLatencyMs] = useState(650);
  const [simulateError, setSimulateError] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<MockUser['role']>('Intern');
  const [department, setDepartment] = useState('Frontend');

  const { data: users, isLoading, isFetching, isError, error, refetch } =
    useGetUsersQuery();
  const [createUser, { isLoading: isCreating }] = useCreateUserMutation();
  const [updateUser, { isLoading: isUpdating }] = useUpdateUserMutation();
  const [deleteUser, { isLoading: isDeleting }] = useDeleteUserMutation();

  const apiCacheSlice = useAppSelector((state) => state.usersDemoApi);

  useEffect(() => subscribeApiTraces(setTraces), []);

  useEffect(() => {
    setApiSimulatorConfig({ latencyMs, simulateError });
  }, [latencyMs, simulateError]);

  const handleCreate = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    onTriggerStepSequence?.();
    await createUser({
      name: name.trim(),
      email: email.trim(),
      role,
      department,
    });
    setName('');
    setEmail('');
  };

  const handlePromote = async (user: MockUser) => {
    const nextRole: MockUser['role'] =
      user.role === 'Intern'
        ? 'Junior Dev'
        : user.role === 'Junior Dev'
          ? 'Senior Dev'
          : user.role === 'Senior Dev'
            ? 'Tech Lead'
            : 'Intern';
    onTriggerStepSequence?.();
    await updateUser({ ...user, role: nextRole });
  };

  const handleResetServer = () => {
    setSimulateError(false);
    setLatencyMs(650);
    setApiSimulatorConfig({ latencyMs: 650, simulateError: false });
    resetMockUsersServer();
    dispatch(usersDemoApi.util.resetApiState());
  };

  const latestTrace = traces[0];

  return (
    <div className="space-y-5">
      <div className="rounded-xl border border-amber-500/25 bg-amber-500/10 px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 text-xs text-amber-200">
          <Wifi className="w-4 h-4 shrink-0" />
          <span>
            <strong>Real RTK Query + Simulated REST Backend:</strong>{' '}
            Caching, <code className="font-mono">providesTags</code>, and{' '}
            <code className="font-mono">invalidatesTags</code> run inside the actual Redux store while HTTP responses are simulated in-memory.
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-2 text-xs text-slate-200">
            <span className="text-slate-400">Latency:</span>
            <select
              value={latencyMs}
              onChange={(e) => setLatencyMs(Number(e.target.value))}
              className="rounded-md bg-surface-900 border border-slate-700 px-2 py-1 text-xs text-white"
            >
              <option value={150}>150ms (Fast)</option>
              <option value={650}>650ms (Normal)</option>
              <option value={1800}>1800ms (Slow)</option>
            </select>
          </label>

          <button
            onClick={() => setSimulateError((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-semibold border transition-colors ${
              simulateError
                ? 'bg-rose-500/20 text-rose-200 border-rose-500/40'
                : 'bg-surface-900 text-slate-300 border-slate-700 hover:border-slate-500'
            }`}
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            {simulateError ? 'Error Mode ON (500)' : 'Simulate API Failure'}
          </button>

          <button
            onClick={() => {
              onTriggerStepSequence?.();
              refetch();
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-semibold bg-emerald-600/20 text-emerald-200 border border-emerald-500/30 hover:bg-emerald-600/30"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isFetching ? 'animate-spin' : ''}`} />
            Refetch
          </button>

          <button
            onClick={handleResetServer}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-medium bg-slate-800 text-slate-300 hover:text-white"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-12">
        <div className="lg:col-span-7 space-y-4">
          <div className="rounded-xl border border-slate-800 bg-surface-900 p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Database className="w-4 h-4 text-emerald-400" />
                <h4 className="text-sm font-semibold text-white">
                  Users List (useGetUsersQuery)
                </h4>
              </div>
              <div className="flex items-center gap-2 text-[11px] font-mono">
                <span
                  className={`px-2 py-0.5 rounded-full border ${
                    isFetching
                      ? 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30'
                      : isError
                        ? 'bg-rose-500/15 text-rose-300 border-rose-500/30'
                        : 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                  }`}
                >
                  {isLoading
                    ? 'isLoading: true'
                    : isFetching
                      ? 'isFetching: true (refetching)'
                      : isError
                        ? 'isError: true'
                        : 'CACHE READY'}
                </span>
              </div>
            </div>

            {isLoading ? (
              <div className="flex items-center justify-center gap-2 py-10 text-sm text-slate-400">
                <Loader2 className="w-5 h-5 animate-spin text-violet-400" />
                Fetching GET /api/users...
              </div>
            ) : isError ? (
              <div className="rounded-lg border border-rose-500/30 bg-rose-500/10 p-4 text-xs text-rose-200 flex items-center justify-between gap-3">
                <div>
                  <div className="font-semibold mb-0.5">Request Failed</div>
                  <div className="font-mono text-rose-300/90">
                    {JSON.stringify(error)}
                  </div>
                </div>
                <button
                  onClick={() => refetch()}
                  className="px-3 py-1.5 rounded bg-rose-600 hover:bg-rose-500 text-white font-semibold shrink-0"
                >
                  Retry
                </button>
              </div>
            ) : (
              <div className="divide-y divide-slate-800 rounded-lg border border-slate-800 overflow-hidden">
                {users?.map((user) => (
                  <div
                    key={user.id}
                    className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 bg-surface-850/60"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-white">
                        {user.name}
                      </div>
                      <div className="text-xs text-slate-400">
                        {user.email} · {user.department}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-violet-500/15 text-violet-200 border border-violet-500/20">
                        {user.role}
                      </span>
                      <button
                        disabled={isUpdating}
                        onClick={() => handlePromote(user)}
                        className="inline-flex items-center gap-1 px-2 py-1 rounded text-[11px] font-medium bg-slate-800 text-cyan-300 hover:bg-slate-700"
                        title="PUT /api/users/:id (cycle role)"
                      >
                        <Pencil className="w-3 h-3" />
                        Update
                      </button>
                      <button
                        disabled={isDeleting}
                        onClick={() => {
                          onTriggerStepSequence?.();
                          deleteUser(user.id);
                        }}
                        className="p-1.5 rounded text-slate-400 hover:text-rose-400 hover:bg-slate-800"
                        title="DELETE /api/users/:id"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <form
              onSubmit={handleCreate}
              className="grid gap-2 sm:grid-cols-12 pt-2 border-t border-slate-800"
            >
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full name"
                className="sm:col-span-4 rounded-lg border border-slate-700 bg-surface-950 px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
              />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="email@devvisual.dev"
                className="sm:col-span-4 rounded-lg border border-slate-700 bg-surface-950 px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
              />
              <select
                value={role}
                onChange={(e) => setRole(e.target.value as MockUser['role'])}
                className="sm:col-span-2 rounded-lg border border-slate-700 bg-surface-950 px-2 py-2 text-xs text-white"
              >
                <option value="Intern">Intern</option>
                <option value="Junior Dev">Junior Dev</option>
                <option value="Senior Dev">Senior Dev</option>
                <option value="Tech Lead">Tech Lead</option>
              </select>
              <button
                type="submit"
                disabled={isCreating}
                className="sm:col-span-2 inline-flex items-center justify-center gap-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 px-3 py-2 text-xs font-semibold text-white disabled:opacity-50"
              >
                {isCreating ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Plus className="w-3.5 h-3.5" />
                )}
                Create
              </button>
              <input
                type="text"
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                placeholder="Department"
                className="sm:col-span-12 rounded-lg border border-slate-800 bg-surface-950/60 px-3 py-1.5 text-[11px] text-slate-300 placeholder-slate-500 focus:outline-none"
              />
            </form>
          </div>

          <div className="rounded-xl border border-slate-800 bg-surface-900 overflow-hidden">
            <div className="px-4 py-2.5 border-b border-slate-800 bg-surface-850/70 text-xs font-semibold uppercase tracking-wider text-slate-300">
              HTTP Lifecycle Trace (Simulated Network)
            </div>
            <div className="max-h-60 overflow-y-auto divide-y divide-slate-800/70">
              {traces.length === 0 ? (
                <div className="p-4 text-xs text-slate-500 text-center">
                  Network requests and cache invalidations will appear here.
                </div>
              ) : (
                traces.map((tr) => (
                  <div key={tr.id} className="px-4 py-3 space-y-1">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-2 font-mono">
                        <span
                          className={`px-1.5 py-0.5 rounded font-bold text-[10px] ${
                            tr.method === 'GET'
                              ? 'bg-cyan-500/20 text-cyan-300'
                              : tr.method === 'POST'
                                ? 'bg-emerald-500/20 text-emerald-300'
                                : tr.method === 'PUT'
                                  ? 'bg-amber-500/20 text-amber-300'
                                  : 'bg-rose-500/20 text-rose-300'
                          }`}
                        >
                          {tr.method}
                        </span>
                        <span className="text-slate-200">{tr.url}</span>
                      </div>
                      <span
                        className={`font-mono text-[11px] font-semibold ${
                          tr.status === 500 ? 'text-rose-400' : 'text-emerald-400'
                        }`}
                      >
                        {tr.status} · {tr.durationMs}ms
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-400">{tr.note}</div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-4">
          {latestTrace && (
            <StateInspector
              title="Latest Request / Response"
              isSimulation
              badgeText={`${latestTrace.method} ${latestTrace.status}`}
              data={{
                url: latestTrace.url,
                headers: latestTrace.headers,
                requestBody: latestTrace.requestBody ?? null,
                responseBody: latestTrace.responseBody,
              }}
            />
          )}
          <StateInspector
            title="Redux Cache: state.usersDemoApi"
            badgeText="Tag: Users"
            data={{
              queries: Object.fromEntries(
                Object.entries(apiCacheSlice.queries).map(([k, v]) => [
                  k,
                  {
                    status: v?.status,
                    endpointName: v?.endpointName,
                    hasData: Boolean(v?.data),
                    itemCount: Array.isArray(v?.data) ? v.data.length : undefined,
                  },
                ])
              ),
              providedTags: apiCacheSlice.provided,
            }}
          />
        </div>
      </div>
    </div>
  );
}
