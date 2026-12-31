import { createApi, BaseQueryFn } from '@reduxjs/toolkit/query/react';
import { MockUser } from '@devvisual/shared';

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
];

let usersDb: MockUser[] = INITIAL_USERS.map((u) => ({ ...u }));
let simulateFailure = false;

export function setMobileApiFailure(flag: boolean) {
  simulateFailure = flag;
}

export function resetMobileUsersDb() {
  usersDb = INITIAL_USERS.map((u) => ({ ...u }));
  simulateFailure = false;
}

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const mobileSimulatedBaseQuery: BaseQueryFn<
  { url: string; method?: 'GET' | 'POST' | 'DELETE'; body?: unknown },
  unknown,
  { status: number; data: { message: string } }
> = async ({ url, method = 'GET', body }) => {
  await wait(450);

  if (simulateFailure) {
    return {
      error: { status: 500, data: { message: 'Simulated 500 server error' } },
    };
  }

  if (method === 'GET' && url === '/users') {
    return { data: usersDb.map((u) => ({ ...u })) };
  }

  if (method === 'POST' && url === '/users') {
    const incoming = body as Omit<MockUser, 'id'>;
    const created: MockUser = { ...incoming, id: `u-${Date.now().toString(36)}` };
    usersDb = [...usersDb, created];
    return { data: created };
  }

  if (method === 'DELETE' && url.startsWith('/users/')) {
    const id = url.replace('/users/', '');
    usersDb = usersDb.filter((u) => u.id !== id);
    return { data: { deleted: true, id } };
  }

  return { error: { status: 404, data: { message: 'Route not found' } } };
};

export const usersDemoApi = createApi({
  reducerPath: 'usersDemoApi',
  baseQuery: mobileSimulatedBaseQuery,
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
    deleteUser: builder.mutation<{ deleted: boolean; id: string }, string>({
      query: (id) => ({ url: `/users/${id}`, method: 'DELETE' }),
      invalidatesTags: ['Users'],
    }),
  }),
});

export const {
  useGetUsersQuery,
  useCreateUserMutation,
  useDeleteUserMutation,
} = usersDemoApi;
