import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { formatTimestamp, TodoItem } from '@devvisual/shared';

export interface TodoActionLog {
  id: string;
  type: string;
  payload?: unknown;
  itemCount: number;
  timestamp: string;
}

interface TodoDemoState {
  items: TodoItem[];
  lastActionType: string | null;
  history: TodoActionLog[];
}

const initialItems: TodoItem[] = [
  {
    id: 'todo-1',
    title: 'Inspect how dispatch sends an action object',
    completed: true,
    createdAt: formatTimestamp(),
  },
  {
    id: 'todo-2',
    title: 'Toggle or edit a task to watch the reducer run',
    completed: false,
    createdAt: formatTimestamp(),
  },
];

const initialState: TodoDemoState = {
  items: initialItems,
  lastActionType: null,
  history: [],
};

function pushLog(state: TodoDemoState, type: string, payload?: unknown) {
  state.lastActionType = type;
  state.history.unshift({
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    type,
    payload,
    itemCount: state.items.length,
    timestamp: formatTimestamp(),
  });
  if (state.history.length > 18) {
    state.history.pop();
  }
}

const todoDemoSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    addTodo: (state, action: PayloadAction<string>) => {
      const title = action.payload.trim();
      if (!title) return;
      state.items.push({
        id: `todo-${Date.now().toString(36)}`,
        title,
        completed: false,
        createdAt: formatTimestamp(),
      });
      pushLog(state, 'todos/addTodo', title);
    },
    toggleTodo: (state, action: PayloadAction<string>) => {
      const target = state.items.find((t) => t.id === action.payload);
      if (!target) return;
      target.completed = !target.completed;
      pushLog(state, 'todos/toggleTodo', { id: target.id, completed: target.completed });
    },
    updateTodo: (state, action: PayloadAction<{ id: string; title: string }>) => {
      const target = state.items.find((t) => t.id === action.payload.id);
      const trimmed = action.payload.title.trim();
      if (!target || !trimmed) return;
      target.title = trimmed;
      pushLog(state, 'todos/updateTodo', { id: target.id, title: trimmed });
    },
    deleteTodo: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((t) => t.id !== action.payload);
      pushLog(state, 'todos/deleteTodo', action.payload);
    },
    resetTodosDemo: () => ({
      items: initialItems.map((item) => ({ ...item })),
      lastActionType: 'todos/resetDemo',
      history: [],
    }),
  },
});

export const {
  addTodo,
  toggleTodo,
  updateTodo,
  deleteTodo,
  resetTodosDemo,
} = todoDemoSlice.actions;

export default todoDemoSlice.reducer;
