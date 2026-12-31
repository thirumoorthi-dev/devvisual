import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { formatTimestamp, TodoItem } from '@devvisual/shared';

interface TodoState {
  items: TodoItem[];
  lastActionType: string | null;
}

const initialItems: TodoItem[] = [
  {
    id: 'm-1',
    title: 'Tap a todo to dispatch todos/toggleTodo',
    completed: false,
    createdAt: formatTimestamp(),
  },
  {
    id: 'm-2',
    title: 'Watch the Redux store snapshot update',
    completed: true,
    createdAt: formatTimestamp(),
  },
];

const initialState: TodoState = {
  items: initialItems,
  lastActionType: null,
};

const todoDemoSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    addTodo: (state, action: PayloadAction<string>) => {
      const title = action.payload.trim();
      if (!title) return;
      state.items.push({
        id: `m-${Date.now().toString(36)}`,
        title,
        completed: false,
        createdAt: formatTimestamp(),
      });
      state.lastActionType = 'todos/addTodo';
    },
    toggleTodo: (state, action: PayloadAction<string>) => {
      const target = state.items.find((t) => t.id === action.payload);
      if (!target) return;
      target.completed = !target.completed;
      state.lastActionType = 'todos/toggleTodo';
    },
    deleteTodo: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((t) => t.id !== action.payload);
      state.lastActionType = 'todos/deleteTodo';
    },
    resetTodos: () => ({
      items: initialItems.map((i) => ({ ...i })),
      lastActionType: 'todos/reset',
    }),
  },
});

export const { addTodo, toggleTodo, deleteTodo, resetTodos } =
  todoDemoSlice.actions;

export default todoDemoSlice.reducer;
