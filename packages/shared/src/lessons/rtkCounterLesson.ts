import { Lesson } from '../types';

export const rtkCounterLesson: Lesson = {
  id: 'rtk-counter',
  slug: 'redux-toolkit-counter',
  moduleId: 'redux-toolkit',
  title: 'Counter Application: Inside the Redux Flow',
  summary:
    'Interact with a real Redux Toolkit counter and watch every button click become an action, run inside a reducer, update the store, and re-render the React UI.',
  difficulty: 'beginner',
  estimatedMinutes: 15,
  demoType: 'rtk-counter',
  isInteractive: true,
  objectives: [
    'Trace the unidirectional Redux data flow from UI click to re-render.',
    'Understand what configureStore(), createSlice(), useDispatch(), and useSelector() each do.',
    'Explain why reducers look like they mutate state when Redux Toolkit uses Immer under the hood.',
    'Predict the exact action object dispatched for increment, decrement, and reset.',
  ],
  whatIsIt:
    'Redux Toolkit (RTK) is the official, modern way to manage shared application state in React apps. A Counter is the simplest example that reveals the entire engine: one piece of state (count), three clear actions (increment, decrement, reset), one reducer slice, and one store.',
  whyDoWeNeedIt:
    'When a value only lives inside a single component, useState is enough. As soon as a navbar badge, a dashboard card, and a settings panel all need to read or update the same state, passing props through many layers becomes messy and error-prone. Redux gives your entire app one predictable source of truth.',
  problemItSolves:
    'Without centralized state management, multiple components copy the same data and fall out of sync. Redux solves this by forbidding random edits to shared data: every change must be requested by dispatching a named action, calculated by a pure reducer, and broadcast to subscribed components.',
  howItWorksInternally: [
    'The component reads state.counter.value using useSelector(). That hook subscribes the component to store updates.',
    'When the user clicks Increment, the component calls dispatch(increment()).',
    'increment() returns a plain action object: { type: "counter/increment" }.',
    'The Redux store passes the current state and that action into the counter reducer created by createSlice().',
    'Inside the reducer, Immer wraps the current state in a draft proxy. Writing state.value += 1 safely produces a brand-new immutable state object.',
    'The store replaces its old state reference with the new one and notifies all subscribed selectors.',
    'useSelector() compares the old selected value with the new one. Because 0 !== 1, React re-renders the component with the new count.',
  ],
  realWorldAnalogy: {
    title: 'A Bank Teller Window',
    description:
      'You never walk into the bank vault to edit your own balance (direct state mutation). Instead, you hand a written deposit slip (action) to the teller (dispatch). The teller follows strict bank rules (reducer) to update the official ledger (store). Once updated, your mobile app and receipt display the new balance (UI re-render).',
  },
  realWorldExample:
    'Think of an e-commerce shopping cart badge in the top header. Product cards, the cart drawer, and the checkout page all read and update the same item count from one Redux store.',
  flowNodes: [
    {
      id: 'ui-component',
      label: 'React Component',
      subtitle: 'Reads count via useSelector',
      kind: 'ui',
      x: 40,
      y: 120,
    },
    {
      id: 'user-event',
      label: 'User Interaction',
      subtitle: 'Clicks Increment / Decrement',
      kind: 'event',
      x: 240,
      y: 40,
    },
    {
      id: 'dispatch-action',
      label: 'dispatch(action)',
      subtitle: '{ type: "counter/increment" }',
      kind: 'action',
      x: 450,
      y: 40,
    },
    {
      id: 'reducer',
      label: 'Slice Reducer',
      subtitle: 'Immer produces next state',
      kind: 'reducer',
      x: 660,
      y: 120,
    },
    {
      id: 'store',
      label: 'Redux Store',
      subtitle: 'Saves updated state tree',
      kind: 'store',
      x: 450,
      y: 205,
    },
    {
      id: 'selector',
      label: 'useSelector()',
      subtitle: 'Detects change & notifies UI',
      kind: 'selector',
      x: 240,
      y: 205,
    },
  ],
  flowEdges: [
    { id: 'e-ui-event', source: 'ui-component', target: 'user-event', label: 'onClick' },
    { id: 'e-event-dispatch', source: 'user-event', target: 'dispatch-action', label: 'calls' },
    { id: 'e-dispatch-reducer', source: 'dispatch-action', target: 'reducer', label: 'action' },
    { id: 'e-reducer-store', source: 'reducer', target: 'store', label: 'new state' },
    { id: 'e-store-selector', source: 'store', target: 'selector', label: 'notifies' },
    { id: 'e-selector-ui', source: 'selector', target: 'ui-component', label: 're-render' },
  ],
  defaultSteps: [
    {
      stepIndex: 0,
      title: '1. React renders current count',
      description:
        'CounterView calls useSelector((state) => state.counter.value) and receives the current value from the Redux store.',
      activeNodeId: 'ui-component',
      highlightedLines: [21, 22],
      stateSnapshotLabel: 'Initial Store State',
      stateSnapshot: {
        counter: { value: 0 },
        lastAction: null,
      },
    },
    {
      stepIndex: 1,
      title: '2. User clicks the Increment button',
      description:
        'The button onClick handler fires inside React. Nothing in the store has changed yet.',
      activeNodeId: 'user-event',
      activeEdgeId: 'e-ui-event',
      highlightedLines: [25],
      stateSnapshotLabel: 'Event Triggered',
      stateSnapshot: {
        event: 'onClick',
        counter: { value: 0 },
      },
    },
    {
      stepIndex: 2,
      title: '3. Action is created and dispatched',
      description:
        'dispatch(increment()) sends a plain action object { type: "counter/increment" } into the Redux store.',
      activeNodeId: 'dispatch-action',
      activeEdgeId: 'e-event-dispatch',
      highlightedLines: [25],
      stateSnapshotLabel: 'Dispatched Action',
      stateSnapshot: {
        action: { type: 'counter/increment' },
        previousValue: 0,
      },
    },
    {
      stepIndex: 3,
      title: '4. Counter reducer calculates next state',
      description:
        'Redux matches "counter/increment" to the increment case reducer. Immer lets us write state.value += 1 while keeping the update immutable.',
      activeNodeId: 'reducer',
      activeEdgeId: 'e-dispatch-reducer',
      highlightedLines: [7, 8, 9],
      stateSnapshotLabel: 'Inside Reducer (Immer Draft)',
      stateSnapshot: {
        draftBefore: { value: 0 },
        draftAfter: { value: 1 },
      },
    },
    {
      stepIndex: 4,
      title: '5. Store commits new state snapshot',
      description:
        'The Redux store saves the brand-new state object { counter: { value: 1 } } and keeps a clean state transition.',
      activeNodeId: 'store',
      activeEdgeId: 'e-reducer-store',
      highlightedLines: [17, 18],
      stateSnapshotLabel: 'Updated Redux Store',
      stateSnapshot: {
        counter: { value: 1 },
        lastAction: 'counter/increment',
      },
    },
    {
      stepIndex: 5,
      title: '6. useSelector notifies React to re-render',
      description:
        'useSelector compares old value (0) and new value (1). Because they differ, React re-renders CounterView with 1.',
      activeNodeId: 'selector',
      activeEdgeId: 'e-store-selector',
      highlightedLines: [22, 24],
      stateSnapshotLabel: 'Component Re-rendered',
      stateSnapshot: {
        selectedValue: 1,
        rerendered: true,
      },
    },
  ],
  codeExamples: [
    {
      id: 'counter-slice',
      title: 'counterSlice.ts + CounterView.tsx',
      filename: 'counterSlice.ts',
      language: 'tsx',
      code: `import { createSlice, configureStore } from '@reduxjs/toolkit';
import { useSelector, useDispatch } from 'react-redux';

const counterSlice = createSlice({
  name: 'counter',
  initialState: { value: 0 },
  reducers: {
    increment: (state) => {
      state.value += 1;
    },
    decrement: (state) => {
      state.value -= 1;
    },
    reset: (state) => {
      state.value = 0;
    },
  },
});

export const { increment, decrement, reset } = counterSlice.actions;

export const store = configureStore({
  reducer: {
    counter: counterSlice.reducer,
  },
});

export function CounterView() {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <div>
      <h2>{count}</h2>
      <button onClick={() => dispatch(increment())}>+</button>
      <button onClick={() => dispatch(decrement())}>-</button>
      <button onClick={() => dispatch(reset())}>Reset</button>
    </div>
  );
}`,
      output: 'Dispatched: { type: "counter/increment" } -> state.counter.value = 1',
      lineExplanations: [
        {
          lines: [4, 5, 6],
          title: 'Define the slice',
          explanation:
            'createSlice() groups the slice name, initial state, and reducer functions together in one place. The name becomes the prefix for every action type.',
          keywords: ['createSlice', 'name', 'initialState'],
        },
        {
          lines: [8, 9, 10],
          title: 'Safe "mutating" syntax via Immer',
          explanation:
            'Writing state.value += 1 looks like direct mutation, but Redux Toolkit runs it through Immer so a brand-new immutable state object is returned.',
          keywords: ['reducers', 'Immer', 'immutability'],
        },
        {
          lines: [20],
          title: 'Auto-generated action creators',
          explanation:
            'createSlice automatically builds increment(), decrement(), and reset(). Calling increment() returns { type: "counter/increment" }.',
          keywords: ['actions', 'action creator'],
        },
        {
          lines: [22, 23, 24, 25, 26],
          title: 'Create the single Redux store',
          explanation:
            'configureStore() combines your slice reducers, adds helpful default middleware, and wires up Redux DevTools automatically.',
          keywords: ['configureStore', 'reducer'],
        },
        {
          lines: [29, 30, 35],
          title: 'Connect React with hooks',
          explanation:
            'useSelector() reads state and subscribes to changes. useDispatch() gives you the function that sends actions into the store.',
          keywords: ['useSelector', 'useDispatch'],
        },
      ],
    },
  ],
  commonMistakes: [
    {
      id: 'cm-mutate-outside',
      title: 'Mutating Redux state outside a reducer',
      wrongCode: `const count = useSelector((s) => s.counter.value);\ncount = count + 1;`,
      rightCode: `const dispatch = useDispatch();\ndispatch(increment());`,
      whyItMatters:
        'Reassigning a local variable does not notify the Redux store. Other components stay stale and Redux DevTools never records the change.',
    },
    {
      id: 'cm-missing-call',
      title: 'Dispatching the action creator without calling it',
      wrongCode: `dispatch(increment);`,
      rightCode: `dispatch(increment());`,
      whyItMatters:
        'dispatch expects an action object like { type: "counter/increment" }, not the function itself.',
    },
    {
      id: 'cm-over-selecting',
      title: 'Selecting the entire store state',
      wrongCode: `const state = useSelector((state) => state);`,
      rightCode: `const count = useSelector((state) => state.counter.value);`,
      whyItMatters:
        'Selecting the whole store forces your component to re-render whenever any unrelated slice changes.',
    },
  ],
  exercises: [
    {
      id: 'ex-increment-by',
      title: 'Add incrementByAmount(payload)',
      difficulty: 'beginner',
      prompt:
        'Extend counterSlice with a new reducer called incrementByAmount that accepts a number in action.payload and adds it to state.value.',
      hints: [
        'Import PayloadAction<number> from @reduxjs/toolkit for TypeScript safety.',
        'Use state.value += action.payload inside reducers.',
        'Export incrementByAmount from counterSlice.actions.',
      ],
      solutionCode: `incrementByAmount: (state, action: PayloadAction<number>) => {\n  state.value += action.payload;\n}`,
    },
  ],
  quiz: [
    {
      id: 'q-rtk-counter-1',
      question: 'What object does calling increment() from counterSlice.actions return?',
      options: [
        { id: 'a', label: '{ type: "counter/increment" }' },
        { id: 'b', label: 'The updated counter value as a number' },
        { id: 'c', label: 'A Promise that resolves after re-render' },
        { id: 'd', label: 'The entire Redux store' },
      ],
      correctOptionId: 'a',
      explanation:
        'Action creators generated by createSlice return a plain action object whose type combines the slice name and reducer key.',
    },
    {
      id: 'q-rtk-counter-2',
      question: 'Why is state.value += 1 safe inside a Redux Toolkit createSlice reducer?',
      options: [
        { id: 'a', label: 'JavaScript objects are automatically immutable' },
        { id: 'b', label: 'Redux Toolkit uses Immer to turn draft edits into immutable updates' },
        { id: 'c', label: 'React disables mutation checks in production' },
        { id: 'd', label: 'Only numbers can be mutated in Redux' },
      ],
      correctOptionId: 'b',
      explanation:
        'Immer creates a draft proxy inside createSlice reducers and produces a new immutable state object behind the scenes.',
    },
    {
      id: 'q-rtk-counter-3',
      question: 'Which hook triggers a React re-render when the selected slice of Redux state changes?',
      options: [
        { id: 'a', label: 'useDispatch()' },
        { id: 'b', label: 'createSlice()' },
        { id: 'c', label: 'useSelector()' },
        { id: 'd', label: 'configureStore()' },
      ],
      correctOptionId: 'c',
      explanation:
        'useSelector() subscribes the component to the Redux store and re-renders whenever its returned value changes.',
    },
  ],
};
