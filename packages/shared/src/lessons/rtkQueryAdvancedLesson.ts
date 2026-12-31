import { Lesson } from '../types';

export const rtkQueryAdvancedLesson: Lesson = {
  id: 'rtk-query-advanced',
  slug: 'rtk-query-polling-skip-auth',
  moduleId: 'rtk-query',
  title: 'Advanced RTK Query: Skip, Polling, Transform & Token Refresh',
  summary:
    'Master production RTK Query patterns: conditional fetching with skip, background polling, shaping API payloads with transformResponse, and seamless JWT token refresh.',
  difficulty: 'intermediate',
  estimatedMinutes: 25,
  demoType: 'rtk-query-advanced',
  isInteractive: true,
  objectives: [
    'Prevent unnecessary API requests using the { skip } option.',
    'Keep live dashboards fresh using pollingInterval.',
    'Convert raw backend DTOs into UI-friendly models with transformResponse.',
    'Visualize how a custom baseQuery handles 401 responses by refreshing a JWT and retrying automatically.',
  ],
  whatIsIt:
    'Real production apps need more than basic GET and POST calls. RTK Query provides built-in options like skip, pollingInterval, transformResponse, and custom baseQuery wrappers so complex API workflows stay declarative and clean.',
  whyDoWeNeedIt:
    'Without these patterns, components fire broken calls with undefined IDs, show stale live metrics, scatter JSON mapping across every screen, or kick users out the moment an access token expires.',
  problemItSolves:
    'Instead of duplicating auth checks, setInterval loops, and DTO mappers in dozens of React components, you configure them once inside your API slice where every hook inherits the behavior automatically.',
  howItWorksInternally: [
    'skip: true tells RTK Query not to start a subscription or send an HTTP request until the condition becomes false.',
    'pollingInterval: 3000 schedules an automatic background refetch every 3 seconds while the component stays mounted.',
    'transformResponse(raw) runs once right after a 200 OK response arrives and before storing the result in the Redux cache.',
    'A baseQueryWithReauth wrapper intercepts 401 Unauthorized responses, calls POST /auth/refresh, stores the new access token, and transparently retries the original request.',
  ],
  realWorldAnalogy: {
    title: 'An Executive Concierge Desk',
    description:
      'skip means "don’t call until the guest arrives." polling means "check flight status every 3 minutes." transformResponse means "summarize the 10-page report into 3 bullet points." Token refresh means "when the visitor badge expires, renew it quietly at the desk instead of sending the guest home."',
  },
  realWorldExample:
    'ERP and SaaS dashboards frequently skip customer detail queries until a row is selected, poll order status boards every few seconds, normalize PascalCase/snake_case API responses, and refresh short-lived JWT tokens silently.',
  flowNodes: [
    {
      id: 'rqa-hook',
      label: 'Query Hook',
      subtitle: 'skip / pollingInterval',
      kind: 'ui',
      x: 40,
      y: 120,
    },
    {
      id: 'rqa-base',
      label: 'baseQueryWithReauth',
      subtitle: 'Attaches Bearer JWT',
      kind: 'middleware',
      x: 245,
      y: 120,
    },
    {
      id: 'rqa-401',
      label: '401 Expired',
      subtitle: 'Calls /auth/refresh',
      kind: 'event',
      x: 465,
      y: 40,
    },
    {
      id: 'rqa-retry',
      label: 'Retry Original',
      subtitle: 'Uses new access token',
      kind: 'network',
      x: 465,
      y: 205,
    },
    {
      id: 'rqa-transform',
      label: 'transformResponse',
      subtitle: 'Shapes DTO -> UI model',
      kind: 'reducer',
      x: 690,
      y: 120,
    },
  ],
  flowEdges: [
    { id: 'rqa-e1', source: 'rqa-hook', target: 'rqa-base', label: 'request' },
    { id: 'rqa-e2', source: 'rqa-base', target: 'rqa-401', label: '401' },
    { id: 'rqa-e3', source: 'rqa-401', target: 'rqa-retry', label: 'new JWT' },
    { id: 'rqa-e4', source: 'rqa-retry', target: 'rqa-transform', label: '200 JSON' },
    { id: 'rqa-e5', source: 'rqa-base', target: 'rqa-transform', label: '200 OK' },
  ],
  defaultSteps: [
    {
      stepIndex: 0,
      title: '1. Hook checks skip condition',
      description: 'When skip is false, RTK Query triggers baseQueryWithReauth with the current Bearer token.',
      activeNodeId: 'rqa-hook',
      highlightedLines: [2],
      stateSnapshotLabel: 'Hook State',
      stateSnapshot: { skip: false, pollingInterval: 3000 },
    },
    {
      stepIndex: 1,
      title: '2. baseQuery sends Authorization header',
      description: 'Outgoing HTTP request includes Authorization: Bearer <accessToken>.',
      activeNodeId: 'rqa-base',
      activeEdgeId: 'rqa-e1',
      highlightedLines: [6, 7],
      stateSnapshotLabel: 'Request',
      stateSnapshot: { endpoint: 'GET /api/orders', tokenExpired: true },
    },
    {
      stepIndex: 2,
      title: '3. Server returns 401 -> refresh token runs',
      description: 'Interceptor catches 401 and calls POST /api/auth/refresh to obtain a fresh access token.',
      activeNodeId: 'rqa-401',
      activeEdgeId: 'rqa-e2',
      highlightedLines: [9, 10, 11],
      stateSnapshotLabel: 'Re-auth',
      stateSnapshot: { status: 401, refreshCall: 'POST /api/auth/refresh' },
    },
    {
      stepIndex: 3,
      title: '4. Original request retries transparently',
      description: 'With the new JWT saved in Redux, GET /api/orders runs again and succeeds with 200 OK.',
      activeNodeId: 'rqa-retry',
      activeEdgeId: 'rqa-e3',
      highlightedLines: [12, 13],
      stateSnapshotLabel: 'Retry',
      stateSnapshot: { retryStatus: 200, userNoticed: false },
    },
    {
      stepIndex: 4,
      title: '5. transformResponse cleans data before caching',
      description: 'Raw snake_case JSON is converted into clean camelCase UI objects and stored in the cache.',
      activeNodeId: 'rqa-transform',
      activeEdgeId: 'rqa-e4',
      highlightedLines: [18, 19, 20],
      stateSnapshotLabel: 'Cached UI Model',
      stateSnapshot: { orderCode: 'ORD-1042', totalFormatted: '$149.00' },
    },
  ],
  codeExamples: [
    {
      id: 'rtk-query-reauth',
      title: 'baseQueryWithReauth.ts',
      filename: 'baseQueryWithReauth.ts',
      language: 'typescript',
      code: `const rawBaseQuery = fetchBaseQuery({
  baseUrl: '/api',
  prepareHeaders: (headers, { getState }) => {
    const token = (getState() as RootState).auth.token;
    if (token) headers.set('authorization', \`Bearer \${token}\`);
    return headers;
  },
});

export const baseQueryWithReauth: BaseQueryFn = async (args, api, extra) => {
  let result = await rawBaseQuery(args, api, extra);
  if (result.error && result.error.status === 401) {
    const refresh = await rawBaseQuery('/auth/refresh', api, extra);
    if (refresh.data) {
      api.dispatch(tokenUpdated(refresh.data));
      result = await rawBaseQuery(args, api, extra);
    } else {
      api.dispatch(loggedOut());
    }
  }
  return result;
};`,
      output: 'GET /orders (401) -> GET /auth/refresh (200) -> retry GET /orders (200)',
      lineExplanations: [
        {
          lines: [3, 4, 5, 6, 7],
          title: 'Attach auth header globally',
          explanation: 'prepareHeaders reads the latest JWT from Redux before every outgoing request.',
          keywords: ['prepareHeaders', 'Bearer'],
        },
        {
          lines: [10, 12, 13, 14, 15, 16],
          title: 'Intercept 401 & refresh once',
          explanation: 'If the server rejects with 401, refresh the token, save it, and retry the exact same request.',
          keywords: ['401', 'retry', 'baseQueryWithReauth'],
        },
        {
          lines: [17, 18],
          title: 'Fallback logout',
          explanation: 'If the refresh token is also expired or revoked, clear the session cleanly.',
          keywords: ['loggedOut'],
        },
      ],
    },
  ],
  commonMistakes: [
    {
      id: 'cm-skip-truthy',
      title: 'Calling a query with undefined ID before user selects a row',
      wrongCode: `useGetOrderByIdQuery(selectedId);`,
      rightCode: `useGetOrderByIdQuery(selectedId!, { skip: !selectedId });`,
      whyItMatters:
        'Without skip, RTK Query fires a wasted GET /orders/undefined request that returns 400 or 404.',
    },
  ],
  exercises: [
    {
      id: 'ex-polling',
      title: 'Enable 5-second background polling',
      difficulty: 'beginner',
      prompt: 'Configure useGetOrdersQuery() so it refreshes automatically every 5 seconds while mounted.',
      hints: ['Pass { pollingInterval: 5000 } as the second argument.'],
      solutionCode: `const { data } = useGetOrdersQuery(undefined, {\n  pollingInterval: 5000,\n});`,
    },
  ],
  quiz: [
    {
      id: 'q-rqa-1',
      question: 'When does transformResponse run in RTK Query?',
      options: [
        { id: 'a', label: 'Before sending the HTTP request' },
        { id: 'b', label: 'After the server responds and before storing the result in Redux cache' },
        { id: 'c', label: 'Only when the component unmounts' },
        { id: 'd', label: 'On every React re-render' },
      ],
      correctOptionId: 'b',
      explanation: 'Shaping the response once before caching keeps every consumer component clean and consistent.',
    },
  ],
};
