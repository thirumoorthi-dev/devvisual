import { Lesson } from '../types';

export const rtkTodoLesson: Lesson = {
  id: 'rtk-todo',
  slug: 'redux-toolkit-todo',
  moduleId: 'redux-toolkit',
  title: 'Todo Application: Managing Lists & Payloads',
  summary:
    'Learn how real apps handle create, update, toggle, and delete actions in Redux Toolkit using typed payloads and array updates.',
  difficulty: 'beginner',
  estimatedMinutes: 20,
  demoType: 'rtk-todo',
  isInteractive: true,
  objectives: [
    'Dispatch actions that carry data inside action.payload.',
    'Handle add, toggle, update, and delete operations cleanly in a single slice.',
    'Understand how Redux tracks array updates and keeps UI lists synchronized.',
    'Inspect the full action log and before/after state snapshots.',
  ],
  whatIsIt:
    'A Todo list teaches how Redux Toolkit manages collections of objects instead of a single number. Every button—Add, Edit, Toggle Complete, and Delete—dispatches a distinct action carrying a payload.',
  whyDoWeNeedIt:
    'Real frontend apps constantly manage lists: tasks, orders, notifications, cart items, and filters. Knowing how to model CRUD actions cleanly in Redux Toolkit prevents bugs and keeps state updates predictable.',
  problemItSolves:
    'Managing complex list edits with scattered callbacks often causes accidental mutation bugs, stale array copies, or duplicated counts (like completed task totals). A Redux slice centralizes every list rule in one testable place.',
  howItWorksInternally: [
    'The user submits a title, edits an item, toggles a checkbox, or deletes a todo.',
    'The component dispatches a typed action creator with payload data, such as addTodo("Learn RTK").',
    'The todo reducer receives the current items array (wrapped in an Immer draft) and the action object.',
    'For addTodo, push() appends a new item. For toggleTodo, find() locates the item by id and flips completed. For deleteTodo, filter() returns a new array without that id.',
    'The store replaces state.todos with the updated immutable result.',
    'Any component reading state.todos (both the list and summary counters) re-renders immediately.',
  ],
  realWorldAnalogy: {
    title: 'A Restaurant Kitchen Ticket Board',
    description:
      'Waiters cannot erase orders silently. Instead, each change is a ticket: NEW ORDER (addTodo), MARK READY (toggleTodo), MODIFY NOTE (updateTodo), or CANCEL (deleteTodo). The head chef updates the board in one place so every station sees the same list.',
  },
  realWorldExample:
    'Task trackers like Jira or Linear keep task arrays, filter flags, and selected task IDs in predictable state so boards, sidebars, and badge counts always agree.',
  flowNodes: [
    {
      id: 'todo-ui',
      label: 'Todo List UI',
      subtitle: 'Renders items & counts',
      kind: 'ui',
      x: 40,
      y: 120,
    },
    {
      id: 'todo-form',
      label: 'User Action',
      subtitle: 'Add / Edit / Toggle / Delete',
      kind: 'event',
      x: 245,
      y: 40,
    },
    {
      id: 'todo-action',
      label: 'Action + Payload',
      subtitle: 'e.g. { type, payload }',
      kind: 'action',
      x: 455,
      y: 40,
    },
    {
      id: 'todo-reducer',
      label: 'todosSlice Reducer',
      subtitle: 'Updates items safely',
      kind: 'reducer',
      x: 665,
      y: 120,
    },
    {
      id: 'todo-store',
      label: 'Redux Store',
      subtitle: 'state.todos.items[]',
      kind: 'store',
      x: 455,
      y: 205,
    },
    {
      id: 'todo-selector',
      label: 'Selectors',
      subtitle: 'List + Completed count',
      kind: 'selector',
      x: 245,
      y: 205,
    },
  ],
  flowEdges: [
    { id: 't-ui-form', source: 'todo-ui', target: 'todo-form', label: 'submit/click' },
    { id: 't-form-action', source: 'todo-form', target: 'todo-action', label: 'dispatch' },
    { id: 't-action-reducer', source: 'todo-action', target: 'todo-reducer', label: 'payload' },
    { id: 't-reducer-store', source: 'todo-reducer', target: 'todo-store', label: 'next array' },
    { id: 't-store-selector', source: 'todo-store', target: 'todo-selector', label: 'notify' },
    { id: 't-selector-ui', source: 'todo-selector', target: 'todo-ui', label: 're-render' },
  ],
  defaultSteps: [
    {
      stepIndex: 0,
      title: '1. TodoList reads items from store',
      description:
        'useSelector reads state.todos.items and calculates how many tasks are completed.',
      activeNodeId: 'todo-ui',
      highlightedLines: [29, 30],
      stateSnapshotLabel: 'Current Todos',
      stateSnapshot: {
        itemsCount: 2,
        completedCount: 1,
      },
    },
    {
      stepIndex: 1,
      title: '2. User types a task and clicks Add',
      description:
        'The form handler validates non-empty text and calls dispatch(addTodo(text)).',
      activeNodeId: 'todo-form',
      activeEdgeId: 't-ui-form',
      highlightedLines: [32],
      stateSnapshotLabel: 'Input Submitted',
      stateSnapshot: {
        input: 'Practice RTK Query',
      },
    },
    {
      stepIndex: 2,
      title: '3. Action object carries the payload',
      description:
        'dispatch sends { type: "todos/addTodo", payload: "Practice RTK Query" } into the Redux store.',
      activeNodeId: 'todo-action',
      activeEdgeId: 't-form-action',
      highlightedLines: [8],
      stateSnapshotLabel: 'Dispatched Action',
      stateSnapshot: {
        type: 'todos/addTodo',
        payload: 'Practice RTK Query',
      },
    },
    {
      stepIndex: 3,
      title: '4. Reducer appends the new todo',
      description:
        'Inside addTodo, state.items.push(...) safely adds a new object using Immer.',
      activeNodeId: 'todo-reducer',
      activeEdgeId: 't-action-reducer',
      highlightedLines: [8, 9, 10, 11, 12],
      stateSnapshotLabel: 'Reducer Execution',
      stateSnapshot: {
        operation: 'push',
        newItem: { title: 'Practice RTK Query', completed: false },
      },
    },
    {
      stepIndex: 4,
      title: '5. Store saves updated array reference',
      description:
        'The Redux store commits the new state.todos.items array with length 3.',
      activeNodeId: 'todo-store',
      activeEdgeId: 't-reducer-store',
      highlightedLines: [1, 2, 3],
      stateSnapshotLabel: 'Updated Store',
      stateSnapshot: {
        itemsCount: 3,
        completedCount: 1,
      },
    },
    {
      stepIndex: 5,
      title: '6. Selectors update list and counters',
      description:
        'Both the todo rows and the "1 / 3 completed" summary badge update automatically in the same render pass.',
      activeNodeId: 'todo-selector',
      activeEdgeId: 't-store-selector',
      highlightedLines: [29, 30, 31],
      stateSnapshotLabel: 'UI Synchronized',
      stateSnapshot: {
        visibleRows: 3,
        summary: '1 / 3 completed',
      },
    },
  ],
  codeExamples: [
    {
      id: 'todos-slice',
      title: 'todosSlice.ts',
      filename: 'todosSlice.ts',
      language: 'typescript',
      code: `import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const todosSlice = createSlice({
  name: 'todos',
  initialState: { items: [] as TodoItem[] },
  reducers: {
    addTodo: (state, action: PayloadAction<string>) => {
      state.items.push({
        id: crypto.randomUUID(),
        title: action.payload,
        completed: false,
      });
    },
    toggleTodo: (state, action: PayloadAction<string>) => {
      const target = state.items.find((t) => t.id === action.payload);
      if (target) {
        target.completed = !target.completed;
      }
    },
    updateTodo: (state, action: PayloadAction<{ id: string; title: string }>) => {
      const target = state.items.find((t) => t.id === action.payload.id);
      if (target) {
        target.title = action.payload.title;
      }
    },
    deleteTodo: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((t) => t.id !== action.payload);
    },
  },
});

export const { addTodo, toggleTodo, updateTodo, deleteTodo } = todosSlice.actions;
export default todosSlice.reducer;`,
      output: 'Action log updates with todos/addTodo, todos/toggleTodo, todos/updateTodo, todos/deleteTodo',
      lineExplanations: [
        {
          lines: [7, 8, 9, 10, 11, 12],
          title: 'Adding an item with push()',
          explanation:
            'In classic Redux you had to spread arrays ([...state.items, newItem]). With RTK and Immer, state.items.push() is concise and still immutable.',
          keywords: ['PayloadAction', 'push', 'Immer'],
        },
        {
          lines: [14, 15, 16, 17, 18],
          title: 'Toggling by ID',
          explanation:
            'Find the matching todo by ID. Always guard with if (target) so a missing ID never throws a runtime error.',
          keywords: ['find', 'guard clause'],
        },
        {
          lines: [20, 21, 22, 23, 24],
          title: 'Passing multiple values in payload',
          explanation:
            'An action only has one payload property, so pass an object { id, title } when you need more than one argument.',
          keywords: ['object payload', 'TypeScript'],
        },
        {
          lines: [26, 27],
          title: 'Deleting with filter()',
          explanation:
            'filter() creates a new array without the deleted item. Reassigning state.items cleanly replaces the list.',
          keywords: ['filter', 'reassignment'],
        },
      ],
    },
  ],
  commonMistakes: [
    {
      id: 'cm-two-args',
      title: 'Passing two arguments to a slice action creator',
      wrongCode: `dispatch(updateTodo(todo.id, newTitle));`,
      rightCode: `dispatch(updateTodo({ id: todo.id, title: newTitle }));`,
      whyItMatters:
        'By default, createSlice action creators only read the first argument as action.payload. The second argument is silently ignored.',
    },
    {
      id: 'cm-forgetting-key',
      title: 'Using array index as the React list key',
      wrongCode: `items.map((todo, index) => <Row key={index} todo={todo} />)`,
      rightCode: `items.map((todo) => <Row key={todo.id} todo={todo} />)`,
      whyItMatters:
        'When items are deleted or reordered, index keys confuse React reconciliation and can keep old input values attached to the wrong row.',
    },
  ],
  exercises: [
    {
      id: 'ex-clear-completed',
      title: 'Add clearCompleted reducer',
      difficulty: 'beginner',
      prompt:
        'Create a clearCompleted reducer that removes every todo where completed is true.',
      hints: [
        'Use state.items = state.items.filter((t) => !t.completed).',
        'No payload is needed for this action.',
      ],
      solutionCode: `clearCompleted: (state) => {\n  state.items = state.items.filter((t) => !t.completed);\n}`,
    },
  ],
  quiz: [
    {
      id: 'q-rtk-todo-1',
      question: 'How should you pass both id and title to updateTodo?',
      options: [
        { id: 'a', label: 'dispatch(updateTodo(id, title))' },
        { id: 'b', label: 'dispatch(updateTodo({ id, title }))' },
        { id: 'c', label: 'dispatch({ id, title })' },
        { id: 'd', label: 'dispatch(updateTodo([id, title])) is required by Redux' },
      ],
      correctOptionId: 'b',
      explanation:
        'Default RTK action creators accept a single payload argument, so wrap multiple values inside an object.',
    },
    {
      id: 'q-rtk-todo-2',
      question: 'Which array method cleanly removes one item by ID inside deleteTodo?',
      options: [
        { id: 'a', label: 'state.items.map()' },
        { id: 'b', label: 'state.items.find()' },
        { id: 'c', label: 'state.items = state.items.filter((t) => t.id !== action.payload)' },
        { id: 'd', label: 'state.items.forEach()' },
      ],
      correctOptionId: 'c',
      explanation:
        'filter() returns a new array containing every todo whose ID does not match action.payload.',
    },
  ],
};
