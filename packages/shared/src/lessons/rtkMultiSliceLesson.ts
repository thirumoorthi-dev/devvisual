import { Lesson } from '../types';

export const rtkMultiSliceLesson: Lesson = {
  id: 'rtk-multi-slice',
  slug: 'redux-toolkit-multiple-slices',
  moduleId: 'redux-toolkit',
  title: 'Multiple Slices: User, Cart & Notifications in One Store',
  summary:
    'See how real production apps split state into focused slices (user, cart, notifications) and combine them inside a single Redux store.',
  difficulty: 'intermediate',
  estimatedMinutes: 22,
  demoType: 'rtk-multi-slice',
  isInteractive: true,
  objectives: [
    'Organize a real application into separate, focused Redux slices.',
    'Combine multiple slice reducers cleanly using configureStore().',
    'Coordinate cross-slice workflows (e.g., adding to cart also adds a notification).',
    'Understand how selective useSelector() prevents unrelated components from re-rendering.',
  ],
  whatIsIt:
    'As an app grows, putting every piece of state inside one giant reducer becomes unreadable. Multiple slices let you divide your Redux store by feature — userSlice, cartSlice, and notificationSlice — while still keeping a single unified store.',
  whyDoWeNeedIt:
    'Different features evolve independently. Keeping auth logic inside userSlice, pricing/items inside cartSlice, and toast alerts inside notificationSlice makes code easier to debug, test, and scale across a team.',
  problemItSolves:
    'Without slices, teams either create multiple disconnected stores (breaking cross-feature sync) or one massive switch statement with hundreds of cases. configureStore() combines clean feature slices into one predictable root state tree.',
  howItWorksInternally: [
    'Each slice owns its own initialState, reducers, and generated action creators.',
    'configureStore({ reducer: { user, cart, notifications } }) combines them into one root reducer.',
    'When any action is dispatched, Redux sends it to the root reducer, which passes each slice its own piece of state.',
    'Only the slice matching that action type returns a new object reference; unchanged slices keep their exact old reference.',
    'Components reading unchanged slices via useSelector() do not need to re-render.',
  ],
  realWorldAnalogy: {
    title: 'Departments Under One Roof',
    description:
      'Think of a company (Redux Store) with HR (userSlice), Sales (cartSlice), and Announcements (notificationSlice). Each department manages its own files, but they share one headquarters so Sales can immediately trigger an Announcement when an order completes.',
  },
  realWorldExample:
    'In an e-commerce app, clicking "Add to Cart" updates cartSlice (items & subtotal), while also dispatching a notification to notificationSlice so a toast banner confirms the item was added.',
  flowNodes: [
    {
      id: 'ms-ui',
      label: 'Feature UI',
      subtitle: 'Auth / Shop / Bell',
      kind: 'ui',
      x: 40,
      y: 120,
    },
    {
      id: 'ms-dispatch',
      label: 'dispatch(action)',
      subtitle: 'Namespaced action type',
      kind: 'action',
      x: 250,
      y: 120,
    },
    {
      id: 'ms-user',
      label: 'userSlice',
      subtitle: 'state.user',
      kind: 'reducer',
      x: 470,
      y: 30,
    },
    {
      id: 'ms-cart',
      label: 'cartSlice',
      subtitle: 'state.cart',
      kind: 'reducer',
      x: 470,
      y: 120,
    },
    {
      id: 'ms-notif',
      label: 'notificationSlice',
      subtitle: 'state.notifications',
      kind: 'reducer',
      x: 470,
      y: 210,
    },
    {
      id: 'ms-store',
      label: 'Single Root Store',
      subtitle: '{ user, cart, notifications }',
      kind: 'store',
      x: 690,
      y: 120,
    },
  ],
  flowEdges: [
    { id: 'ms-e1', source: 'ms-ui', target: 'ms-dispatch', label: 'event' },
    { id: 'ms-e2', source: 'ms-dispatch', target: 'ms-user', label: 'user/*' },
    { id: 'ms-e3', source: 'ms-dispatch', target: 'ms-cart', label: 'cart/*' },
    { id: 'ms-e4', source: 'ms-dispatch', target: 'ms-notif', label: 'notif/*' },
    { id: 'ms-e5', source: 'ms-user', target: 'ms-store', label: 'slice' },
    { id: 'ms-e6', source: 'ms-cart', target: 'ms-store', label: 'slice' },
    { id: 'ms-e7', source: 'ms-notif', target: 'ms-store', label: 'slice' },
  ],
  defaultSteps: [
    {
      stepIndex: 0,
      title: '1. User signs in',
      description: 'dispatch(login({ name: "Ananya" })) updates only state.user. state.cart and state.notifications remain unchanged.',
      activeNodeId: 'ms-user',
      activeEdgeId: 'ms-e2',
      highlightedLines: [3, 4, 5],
      stateSnapshotLabel: 'Root Store',
      stateSnapshot: {
        user: { isLoggedIn: true, name: 'Ananya' },
        cartCount: 0,
        notificationsCount: 0,
      },
    },
    {
      stepIndex: 1,
      title: '2. User adds item to cart',
      description: 'dispatch(addItem(product)) runs inside cartSlice and recalculates the cart items.',
      activeNodeId: 'ms-cart',
      activeEdgeId: 'ms-e3',
      highlightedLines: [10, 11, 12],
      stateSnapshotLabel: 'Root Store',
      stateSnapshot: {
        user: { isLoggedIn: true, name: 'Ananya' },
        cartCount: 1,
        notificationsCount: 0,
      },
    },
    {
      stepIndex: 2,
      title: '3. Notification slice logs feedback',
      description: 'dispatch(pushNotification("Added to cart")) appends an alert inside notificationSlice.',
      activeNodeId: 'ms-notif',
      activeEdgeId: 'ms-e4',
      highlightedLines: [17, 18],
      stateSnapshotLabel: 'Root Store',
      stateSnapshot: {
        user: { isLoggedIn: true, name: 'Ananya' },
        cartCount: 1,
        notificationsCount: 1,
      },
    },
    {
      stepIndex: 3,
      title: '4. Combined store holds one unified tree',
      description: 'All three slices stay cleanly organized under one Redux store.',
      activeNodeId: 'ms-store',
      activeEdgeId: 'ms-e6',
      highlightedLines: [21, 22, 23, 24, 25],
      stateSnapshotLabel: 'Combined State Tree',
      stateSnapshot: {
        keys: ['user', 'cart', 'notifications'],
        singleSourceOfTruth: true,
      },
    },
  ],
  codeExamples: [
    {
      id: 'multi-slice-store',
      title: 'store.ts',
      filename: 'store.ts',
      language: 'typescript',
      code: `import { configureStore } from '@reduxjs/toolkit';
import userReducer from './userSlice';
import cartReducer from './cartSlice';
import notificationReducer from './notificationSlice';

export const store = configureStore({
  reducer: {
    user: userReducer,
    cart: cartReducer,
    notifications: notificationReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;`,
      output: 'store.getState() -> { user: {...}, cart: {...}, notifications: {...} }',
      lineExplanations: [
        {
          lines: [6, 7, 8, 9, 10, 11],
          title: 'Combine slices into one store',
          explanation: 'Each key inside reducer becomes a top-level property on state.',
          keywords: ['configureStore', 'reducer'],
        },
        {
          lines: [14, 15],
          title: 'Derive RootState automatically',
          explanation: 'TypeScript infers the exact shape of every combined slice without manual duplication.',
          keywords: ['RootState', 'ReturnType'],
        },
      ],
    },
  ],
  commonMistakes: [
    {
      id: 'cm-duplicate-slice-names',
      title: 'Giving two slices the same name property',
      wrongCode: `createSlice({ name: 'data', ... })\ncreateSlice({ name: 'data', ... })`,
      rightCode: `createSlice({ name: 'user', ... })\ncreateSlice({ name: 'cart', ... })`,
      whyItMatters:
        'Duplicate slice names cause colliding action types (e.g., data/reset) that accidentally update both slices.',
    },
  ],
  exercises: [
    {
      id: 'ex-clear-notifications',
      title: 'Add clearNotifications reducer',
      difficulty: 'beginner',
      prompt: 'Add a clearNotifications reducer to notificationSlice that empties the items array.',
      hints: ['Inside reducers: clearNotifications: (state) => { state.items = []; }'],
      solutionCode: `clearNotifications: (state) => {\n  state.items = [];\n}`,
    },
  ],
  quiz: [
    {
      id: 'q-rtk-ms-1',
      question: 'When configureStore combines { user, cart, notifications }, what happens when you dispatch cart/addItem?',
      options: [
        { id: 'a', label: 'Only cartSlice updates its state; user and notifications keep their existing references' },
        { id: 'b', label: 'All three slices reset to initialState' },
        { id: 'c', label: 'Redux creates a second store just for cart' },
        { id: 'd', label: 'Components reading state.user must manually unsubscribe' },
      ],
      correctOptionId: 'a',
      explanation: 'Every slice reducer runs, and only the matching slice returns a new state reference.',
    },
  ],
};
