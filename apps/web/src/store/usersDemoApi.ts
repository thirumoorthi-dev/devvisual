import { createApi, BaseQueryFn } from '@reduxjs/toolkit/query/react';
import { ApiTraceEntry, formatTimestamp, MockUser } from '@devvisual/shared';

const INITIAL_USERS: MockUser[] = [
  {
    id: 'u-1',
    name: 'Ananya Rao',
    email: 'ananya@devvisual.dev',
    role: 'Junior Dev',
    department: 'Frontend',
  },
  {
    id: 'u-2',
    name: 'Karthik Nair',
    email: 'karthik@devvisual.dev',
    role: 'Intern',
    department: 'Mobile',
  },
  {
    id: 'u-3',
    name: 'Meera Iyer',
    email: 'meera@devvisual.dev',
    role: 'Tech Lead',
    department: 'Platform',
  },
];

let mockUsersDb: MockUser[] = INITIAL_USERS.map((u) => ({ ...u }));

export interface SimulatorConfig {
  latencyMs: number;
  simulateError: boolean;
}

const simulatorConfig: SimulatorConfig = {
  latencyMs: 650,
  simulateError: false,
};

let traceListeners: Array<(entries: ApiTraceEntry[]) => void> = [];
let traceEntries: ApiTraceEntry[] = [];

function emitTrace(entry: ApiTraceEntry) {
  traceEntries = [entry, ...traceEntries].slice(0, 20);
  traceListeners.forEach((listener) => listener([...traceEntries]));
}

export function subscribeApiTraces(listener: (entries: ApiTraceEntry[]) => void): () => void {
  traceListeners.push(listener);
  listener([...traceEntries]);
  return () => {
    traceListeners = traceListeners.filter((l) => l !== listener);
  };
}

export function setApiSimulatorConfig(partial: Partial<SimulatorConfig>) {
  Object.assign(simulatorConfig, partial);
}

export function getApiSimulatorConfig(): SimulatorConfig {
  return { ...simulatorConfig };
}

export function resetMockUsersServer() {
  mockUsersDb = INITIAL_USERS.map((u) => ({ ...u }));
  traceEntries = [];
  traceListeners.forEach((listener) => listener([]));
}

interface SimulatedRequest {
  url: string;
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
  body?: unknown;
}

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const simulatedBaseQuery: BaseQueryFn<
  SimulatedRequest,
  unknown,
  { status: number; data: { message: string } }
> = async ({ url, method = 'GET', body }) => {
  const start = Date.now();
  const headers = {
    'Content-Type': 'application/json',
    Authorization: 'Bearer demo-jwt-token',
    'X-Simulation': 'true',
  };

  await wait(simulatorConfig.latencyMs);

  if (simulatorConfig.simulateError) {
    const errorPayload = { message: 'Simulated 500 Internal Server Error from demo backend.' };
    emitTrace({
      id: `tr-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      timestamp: formatTimestamp(),
      method,
      url: `/api${url}`,
      status: 500,
      headers,
      requestBody: body,
      responseBody: errorPayload,
      durationMs: Date.now() - start,
      cacheTags: ['Users'],
      note: 'Simulated failure triggered — cache preserves previous valid data or shows error state.',
    });
    return { error: { status: 500, data: errorPayload } };
  }

  if (method === 'GET' && url === '/users') {
    const data = mockUsersDb.map((u) => ({ ...u }));
    emitTrace({
      id: `tr-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      timestamp: formatTimestamp(),
      method: 'GET',
      url: '/api/users',
      status: 200,
      headers,
      responseBody: data,
      durationMs: Date.now() - start,
      cacheTags: ['Users'],
      note: 'providesTags: ["Users"] — Response stored inside Redux cache.',
    });
    return { data };
  }

  if (method === 'POST' && url === '/users') {
    const incoming = body as Omit<MockUser, 'id'>;
    const created: MockUser = {
      ...incoming,
      id: `u-${Date.now().toString(36)}`,
    };
    mockUsersDb = [...mockUsersDb, created];
    emitTrace({
      id: `tr-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      timestamp: formatTimestamp(),
      method: 'POST',
      url: '/api/users',
      status: 201,
      headers,
      requestBody: incoming,
      responseBody: created,
      durationMs: Date.now() - start,
      cacheTags: ['Users'],
      note: 'invalidatesTags: ["Users"] — Triggers automatic GET /api/users refetch.',
    });
    return { data: created };
  }

  if (method === 'PUT' && url.startsWith('/users/')) {
    const id = url.replace('/users/', '');
    const incoming = body as Partial<MockUser>;
    mockUsersDb = mockUsersDb.map((u) => (u.id === id ? { ...u, ...incoming } : u));
    const updated = mockUsersDb.find((u) => u.id === id);
    if (!updated) {
      return { error: { status: 404, data: { message: 'User not found' } } };
    }
    emitTrace({
      id: `tr-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      timestamp: formatTimestamp(),
      method: 'PUT',
      url: `/api${url}`,
      status: 200,
      headers,
      requestBody: incoming,
      responseBody: updated,
      durationMs: Date.now() - start,
      cacheTags: ['Users'],
      note: 'invalidatesTags: ["Users"] — Cached Users list marked stale and refetched.',
    });
    return { data: updated };
  }

  if (method === 'DELETE' && url.startsWith('/users/')) {
    const id = url.replace('/users/', '');
    mockUsersDb = mockUsersDb.filter((u) => u.id !== id);
    emitTrace({
      id: `tr-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      timestamp: formatTimestamp(),
      method: 'DELETE',
      url: `/api${url}`,
      status: 200,
      headers,
      responseBody: { deleted: true, id },
      durationMs: Date.now() - start,
      cacheTags: ['Users'],
      note: 'invalidatesTags: ["Users"] — UI stays in sync via automatic refetch.',
    });
    return { data: { deleted: true, id } };
  }

  return { error: { status: 404, data: { message: `Unhandled route: ${method} ${url}` } } };
};

export const usersDemoApi = createApi({
  reducerPath: 'usersDemoApi',
  baseQuery: simulatedBaseQuery,
  tagTypes: ['Users'],
  endpoints: (builder) => ({
    getUsers: builder.query<MockUser[], void>({
      query: () => ({ url: '/users', method: 'GET' }),
      providesTags: ['Users'],
    }),
    createUser: builder.mutation<MockUser, Omit<MockUser, 'id'>>({
      query: (body) => ({ url: '/users', method: 'POST', body }),
      invalidatesTags: ['Users'],
    }),
    updateUser: builder.mutation<MockUser, MockUser>({
      query: ({ id, ...body }) => ({ url: `/users/${id}`, method: 'PUT', body }),
      invalidatesTags: ['Users'],
    }),
    deleteUser: builder.mutation<{ deleted: boolean; id: string }, string>({
      query: (id) => ({ url: `/users/${id}`, method: 'DELETE' }),
      invalidatesTags: ['Users'],
    }),
  }),
});

export const {
  useGetUsersQuery,
  useLazyGetUsersQuery,
  useCreateUserMutation,
  useUpdateUserMutation,
  useDeleteUserMutation,
} = usersDemoApi;
