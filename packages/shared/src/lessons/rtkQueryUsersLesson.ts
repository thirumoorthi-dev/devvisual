import { Lesson } from '../types';

export const rtkQueryUsersLesson: Lesson = {
  id: 'rtk-query-users',
  slug: 'rtk-query-users-api',
  moduleId: 'rtk-query',
  title: 'Users API: Caching, Tags & Full CRUD Lifecycle',
  summary:
    'Trace every step of RTK Query: cache lookup, network request, loading/error states, response caching, mutations, and automatic invalidation with tags.',
  difficulty: 'intermediate',
  estimatedMinutes: 25,
  demoType: 'rtk-query-users',
  isInteractive: true,
  objectives: [
    'Visualize all 8 stages of the RTK Query fetch lifecycle.',
    'Understand the difference between Redux Toolkit client state and RTK Query server state.',
    'See how providesTags and invalidatesTags keep cached lists fresh after POST, PUT, and DELETE.',
    'Simulate loading, cache hits, API errors, and manual refetching.',
  ],
  whatIsIt:
    'RTK Query is a powerful data-fetching and caching tool built right inside Redux Toolkit. Instead of manually writing useEffect, loading booleans, error states, and try/catch blocks in every screen, you declare API endpoints once and RTK Query generates ready-to-use React hooks.',
  whyDoWeNeedIt:
    'Fetching data manually in React quickly leads to duplicated requests, forgotten loading spinners, stale lists after creating an item, and complex cache bugs. RTK Query handles all of that automatically inside your Redux store.',
  problemItSolves:
    'Without a caching layer, switching tabs or opening two components that need /users fires duplicate API calls and shows outdated data after edits. RTK Query deduplicates requests, stores responses in a normalized cache, and refetches automatically when mutations invalidate a tag.',
  howItWorksInternally: [
    'The Users page mounts and calls useGetUsersQuery().',
    'RTK Query checks its internal Redux cache slice for an entry keyed by getUsers(undefined).',
    'If valid cached data already exists, RTK Query returns it immediately with zero network request (Cache Hit).',
    'If the cache is empty or invalidated, RTK Query dispatches a pending request and sets isLoading / isFetching to true.',
    'The HTTP request travels to GET /api/users with headers (such as Authorization).',
    'When the server returns 200 OK JSON, RTK Query stores the response under the "Users" cache tag.',
    'When you call createUser, updateUser, or deleteUser, the mutation carries invalidatesTags: ["Users"].',
    'RTK Query marks the "Users" cache stale and automatically triggers a fresh GET /api/users refetch so the UI stays in sync.',
  ],
  realWorldAnalogy: {
    title: 'A Smart Office Librarian',
    description:
      'You ask the librarian (RTK Query) for the Employee Directory. If it is already on the front desk (cache hit), she hands it over instantly. If not, she fetches it from the archive (API server) and labels it "Users" (providesTags). When HR hires someone (mutation with invalidatesTags), the librarian automatically fetches the newest copy.',
  },
  realWorldExample:
    'In an ERP or admin dashboard, Customer, Order, and User screens all share live server records. RTK Query guarantees that creating a new user in a modal updates the table and dropdowns everywhere automatically.',
  comparison: {
    title: 'Redux Toolkit vs RTK Query',
    rows: [
      {
        aspect: 'Primary Purpose',
        reduxToolkit: 'Managing client/application state and business logic.',
        rtkQuery: 'Managing server data fetching, caching, and synchronization.',
      },
      {
        aspect: 'Example Data',
        reduxToolkit: 'Theme mode, sidebar open/closed, shopping cart draft, UI filters.',
        rtkQuery: 'Users list from API, orders, product catalog, profile details.',
      },
      {
        aspect: 'Boilerplate',
        reduxToolkit: 'Slices, reducers, thunks, manual loading/error flags.',
        rtkQuery: 'Declare endpoints once; hooks & loading states are auto-generated.',
      },
      {
        aspect: 'Caching & Refetch',
        reduxToolkit: 'You must build caching and staleness checks manually.',
        rtkQuery: 'Built-in cache with providesTags and invalidatesTags.',
      },
    ],
  },
  flowNodes: [
    {
      id: 'rq-ui',
      label: 'UsersPage',
      subtitle: 'Calls useGetUsersQuery()',
      kind: 'ui',
      x: 30,
      y: 120,
    },
    {
      id: 'rq-hook',
      label: 'Query Hook',
      subtitle: 'Manages loading/data/error',
      kind: 'action',
      x: 205,
      y: 40,
    },
    {
      id: 'rq-cache',
      label: 'RTK Cache',
      subtitle: 'Checks tag: "Users"',
      kind: 'cache',
      x: 390,
      y: 40,
    },
    {
      id: 'rq-network',
      label: 'HTTP Request',
      subtitle: 'GET /api/users',
      kind: 'network',
      x: 575,
      y: 40,
    },
    {
      id: 'rq-server',
      label: 'API Server',
      subtitle: 'Simulated REST backend',
      kind: 'server',
      x: 740,
      y: 120,
    },
    {
      id: 'rq-store',
      label: 'Cache Stored',
      subtitle: 'providesTags: ["Users"]',
      kind: 'store',
      x: 480,
      y: 205,
    },
    {
      id: 'rq-render',
      label: 'UI Displays Users',
      subtitle: 'Synced with server data',
      kind: 'selector',
      x: 205,
      y: 205,
    },
  ],
  flowEdges: [
    { id: 'rq-e1', source: 'rq-ui', target: 'rq-hook', label: 'mount' },
    { id: 'rq-e2', source: 'rq-hook', target: 'rq-cache', label: 'lookup' },
    { id: 'rq-e3', source: 'rq-cache', target: 'rq-network', label: 'miss' },
    { id: 'rq-e4', source: 'rq-network', target: 'rq-server', label: 'fetch' },
    { id: 'rq-e5', source: 'rq-server', target: 'rq-store', label: '200 JSON' },
    { id: 'rq-e6', source: 'rq-store', target: 'rq-render', label: 'select' },
    { id: 'rq-e7', source: 'rq-render', target: 'rq-ui', label: 'render' },
  ],
  defaultSteps: [
    {
      stepIndex: 0,
      title: '1. User opens UsersPage',
      description: 'React mounts UsersPage and invokes useGetUsersQuery().',
      activeNodeId: 'rq-ui',
      highlightedLines: [29, 30],
      stateSnapshotLabel: 'Component Mounted',
      stateSnapshot: {
        hook: 'useGetUsersQuery()',
        status: 'uninitialized',
      },
    },
    {
      stepIndex: 1,
      title: '2. Query hook checks subscription',
      description: 'RTK Query registers this component as a subscriber to getUsers.',
      activeNodeId: 'rq-hook',
      activeEdgeId: 'rq-e1',
      highlightedLines: [10, 11],
      stateSnapshotLabel: 'Subscription Registered',
      stateSnapshot: {
        endpoint: 'getUsers',
        isLoading: true,
      },
    },
    {
      stepIndex: 2,
      title: '3. RTK Query checks the Redux cache',
      description: 'Does a fresh cached response exist for getUsers(undefined)? If yes, return immediately. Here it is a cache miss.',
      activeNodeId: 'rq-cache',
      activeEdgeId: 'rq-e2',
      highlightedLines: [12],
      stateSnapshotLabel: 'Cache Lookup',
      stateSnapshot: {
        cacheKey: 'getUsers(undefined)',
        result: 'CACHE_MISS',
      },
    },
    {
      stepIndex: 3,
      title: '4. Request is sent over HTTP',
      description: 'fetchBaseQuery builds GET /api/users with headers and sends the request.',
      activeNodeId: 'rq-network',
      activeEdgeId: 'rq-e3',
      highlightedLines: [5, 6, 11],
      stateSnapshotLabel: 'Outgoing HTTP Request',
      stateSnapshot: {
        method: 'GET',
        url: '/api/users',
        isFetching: true,
      },
    },
    {
      stepIndex: 4,
      title: '5. Server responds with JSON',
      description: 'The API returns HTTP 200 OK with the array of users.',
      activeNodeId: 'rq-server',
      activeEdgeId: 'rq-e4',
      highlightedLines: [11],
      stateSnapshotLabel: 'Server Response',
      stateSnapshot: {
        status: 200,
        bodyPreview: '[{ id: "u1", name: "Ananya Rao", ... }]',
      },
    },
    {
      stepIndex: 5,
      title: '6. Response is stored with cache tags',
      description: 'RTK Query saves the response in state.usersApi.queries and attaches providesTags: ["Users"].',
      activeNodeId: 'rq-store',
      activeEdgeId: 'rq-e5',
      highlightedLines: [12],
      stateSnapshotLabel: 'Cache Entry Saved',
      stateSnapshot: {
        tag: 'Users',
        status: 'fulfilled',
        isLoading: false,
      },
    },
    {
      stepIndex: 6,
      title: '7. Hook returns data to UsersPage',
      description: 'UsersPage receives { data, isLoading: false, isError: false } and renders the user cards cleanly.',
      activeNodeId: 'rq-render',
      activeEdgeId: 'rq-e6',
      highlightedLines: [30, 31, 32],
      stateSnapshotLabel: 'UI Rendered',
      stateSnapshot: {
        isLoading: false,
        isError: false,
        usersDisplayed: true,
      },
    },
  ],
  codeExamples: [
    {
      id: 'users-api',
      title: 'usersApi.ts',
      filename: 'usersApi.ts',
      language: 'typescript',
      code: `import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const usersApi = createApi({
  reducerPath: 'usersApi',
  baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
  tagTypes: ['Users'],
  endpoints: (builder) => ({
    getUsers: builder.query<User[], void>({
      query: () => '/users',
      providesTags: ['Users'],
    }),
    createUser: builder.mutation<User, Omit<User, 'id'>>({
      query: (body) => ({
        url: '/users',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Users'],
    }),
    updateUser: builder.mutation<User, User>({
      query: ({ id, ...body }) => ({
        url: \`/users/\${id}\`,
        method: 'PUT',
        body,
      }),
      invalidatesTags: ['Users'],
    }),
    deleteUser: builder.mutation<void, string>({
      query: (id) => ({
        url: \`/users/\${id}\`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Users'],
    }),
  }),
});

export const {
  useGetUsersQuery,
  useCreateUserMutation,
  useUpdateUserMutation,
  useDeleteUserMutation,
} = usersApi;`,
      output: 'POST /api/users -> 201 Created -> invalidatesTags: ["Users"] -> auto GET /api/users',
      lineExplanations: [
        {
          lines: [3, 4, 5, 6],
          title: 'Configure the API slice',
          explanation:
            'createApi defines one cache slice (usersApi), a base URL, and the tagTypes used to link queries with mutations.',
          keywords: ['createApi', 'fetchBaseQuery', 'tagTypes'],
        },
        {
          lines: [8, 9, 10, 11],
          title: 'Query endpoint + providesTags',
          explanation:
            'getUsers fetches data with GET /users and labels the cached response with the "Users" tag.',
          keywords: ['builder.query', 'providesTags'],
        },
        {
          lines: [12, 13, 14, 15, 16, 17, 18, 19],
          title: 'Mutation endpoint + invalidatesTags',
          explanation:
            'createUser sends POST /users. When it succeeds, invalidatesTags tells RTK Query that any cached "Users" data is stale and must refetch.',
          keywords: ['builder.mutation', 'invalidatesTags'],
        },
        {
          lines: [38, 39, 40, 41, 42, 43],
          title: 'Auto-generated React hooks',
          explanation:
            'RTK Query automatically builds hooks matching your endpoint names so components never manually call fetch().',
          keywords: ['useGetUsersQuery', 'useCreateUserMutation'],
        },
      ],
    },
  ],
  commonMistakes: [
    {
      id: 'cm-no-middleware',
      title: 'Forgetting to add api.middleware to configureStore()',
      wrongCode: `export const store = configureStore({\n  reducer: { [usersApi.reducerPath]: usersApi.reducer },\n});`,
      rightCode: `export const store = configureStore({\n  reducer: { [usersApi.reducerPath]: usersApi.reducer },\n  middleware: (getDefault) => getDefault().concat(usersApi.middleware),\n});`,
      whyItMatters:
        'Without api.middleware, caching, invalidation, polling, and refetching will not work.',
    },
    {
      id: 'cm-missing-tags',
      title: 'Missing providesTags or invalidatesTags',
      wrongCode: `createUser: builder.mutation({ query: (body) => ({ url: '/users', method: 'POST', body }) })`,
      rightCode: `createUser: builder.mutation({\n  query: (body) => ({ url: '/users', method: 'POST', body }),\n  invalidatesTags: ['Users'],\n})`,
      whyItMatters:
        'The POST succeeds on the server, but your UI list stays stale until the user manually refreshes the page.',
    },
  ],
  exercises: [
    {
      id: 'ex-skip-query',
      title: 'Add conditional fetching with skip',
      difficulty: 'intermediate',
      prompt:
        'How would you stop useGetUsersQuery() from running until isAuthenticated is true?',
      hints: [
        'Pass undefined as the first argument (the query arg).',
        'Pass { skip: !isAuthenticated } as the second argument.',
      ],
      solutionCode: `const { data, isLoading } = useGetUsersQuery(undefined, {\n  skip: !isAuthenticated,\n});`,
    },
  ],
  quiz: [
    {
      id: 'q-rtk-query-1',
      question: 'What happens when createUser succeeds with invalidatesTags: ["Users"]?',
      options: [
        { id: 'a', label: 'The browser reloads the entire page' },
        { id: 'b', label: 'RTK Query marks cached "Users" data stale and refetches active queries' },
        { id: 'c', label: 'All Redux slices are reset to initialState' },
        { id: 'd', label: 'Nothing happens until you call useEffect' },
      ],
      correctOptionId: 'b',
      explanation:
        'invalidatesTags links mutations to queries that declared matching providesTags so the UI stays automatically synchronized.',
    },
    {
      id: 'q-rtk-query-2',
      question: 'Which statement best describes Redux Toolkit vs RTK Query?',
      options: [
        { id: 'a', label: 'RTK Query replaces React components' },
        { id: 'b', label: 'Redux Toolkit manages client state; RTK Query manages server caching & syncing' },
        { id: 'c', label: 'They cannot be used in the same store' },
        { id: 'd', label: 'RTK Query only works with GraphQL' },
      ],
      correctOptionId: 'b',
      explanation:
        'They work together inside one store: normal slices handle app/UI state while RTK Query handles API data fetching and cache invalidation.',
    },
    {
      id: 'q-rtk-query-3',
      question: 'What happens if a second component calls useGetUsersQuery() while fresh cached data already exists?',
      options: [
        { id: 'a', label: 'It always triggers a duplicate network call' },
        { id: 'b', label: 'It throws a duplicate key error' },
        { id: 'c', label: 'It returns the cached data immediately (cache hit)' },
        { id: 'd', label: 'It clears the store' },
      ],
      correctOptionId: 'c',
      explanation:
        'RTK Query deduplicates subscriptions and serves fresh cached responses without unnecessary network requests.',
    },
  ],
};
