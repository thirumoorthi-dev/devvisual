import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { formatTimestamp } from '@devvisual/shared';

interface MobileActionLog {
  id: string;
  type: string;
  prevValue: number;
  nextValue: number;
  timestamp: string;
}

interface CounterState {
  value: number;
  lastActionType: string | null;
  history: MobileActionLog[];
}

const initialState: CounterState = {
  value: 0,
  lastActionType: null,
  history: [],
};

function log(state: CounterState, type: string, prevValue: number) {
  state.lastActionType = type;
  state.history.unshift({
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    type,
    prevValue,
    nextValue: state.value,
    timestamp: formatTimestamp(),
  });
  if (state.history.length > 10) state.history.pop();
}

const counterDemoSlice = createSlice({
  name: 'counter',
  initialState,
  reducers: {
    increment: (state) => {
      const prev = state.value;
      state.value += 1;
      log(state, 'counter/increment', prev);
    },
    decrement: (state) => {
      const prev = state.value;
      state.value -= 1;
      log(state, 'counter/decrement', prev);
    },
    incrementByAmount: (state, action: PayloadAction<number>) => {
      const prev = state.value;
      state.value += action.payload;
      log(state, `counter/incrementByAmount(${action.payload})`, prev);
    },
    resetCounter: (state) => {
      const prev = state.value;
      state.value = 0;
      log(state, 'counter/reset', prev);
    },
  },
});

export const { increment, decrement, incrementByAmount, resetCounter } =
  counterDemoSlice.actions;

export default counterDemoSlice.reducer;
