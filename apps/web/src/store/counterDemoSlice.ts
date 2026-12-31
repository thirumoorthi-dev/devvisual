import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { formatTimestamp } from '@devvisual/shared';

export interface ActionLogItem {
  id: string;
  type: string;
  payload?: unknown;
  prevValue: number;
  nextValue: number;
  timestamp: string;
}

interface CounterDemoState {
  value: number;
  lastActionType: string | null;
  renderCount: number;
  history: ActionLogItem[];
}

const initialState: CounterDemoState = {
  value: 0,
  lastActionType: null,
  renderCount: 1,
  history: [],
};

function recordLog(
  state: CounterDemoState,
  type: string,
  prevValue: number,
  payload?: unknown
) {
  state.lastActionType = type;
  state.renderCount += 1;
  state.history.unshift({
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    type,
    payload,
    prevValue,
    nextValue: state.value,
    timestamp: formatTimestamp(),
  });
  if (state.history.length > 15) {
    state.history.pop();
  }
}

const counterDemoSlice = createSlice({
  name: 'counter',
  initialState,
  reducers: {
    increment: (state) => {
      const prev = state.value;
      state.value += 1;
      recordLog(state, 'counter/increment', prev);
    },
    decrement: (state) => {
      const prev = state.value;
      state.value -= 1;
      recordLog(state, 'counter/decrement', prev);
    },
    incrementByAmount: (state, action: PayloadAction<number>) => {
      const prev = state.value;
      state.value += action.payload;
      recordLog(state, 'counter/incrementByAmount', prev, action.payload);
    },
    resetCounter: (state) => {
      const prev = state.value;
      state.value = 0;
      recordLog(state, 'counter/reset', prev);
    },
    clearCounterDemo: () => initialState,
  },
});

export const {
  increment,
  decrement,
  incrementByAmount,
  resetCounter,
  clearCounterDemo,
} = counterDemoSlice.actions;

export default counterDemoSlice.reducer;
