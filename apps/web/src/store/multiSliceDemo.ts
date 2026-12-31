import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { formatTimestamp } from '@devvisual/shared';

export interface DemoProduct {
  id: string;
  name: string;
  price: number;
}

export interface CartEntry extends DemoProduct {
  qty: number;
}

export interface NotificationEntry {
  id: string;
  message: string;
  kind: 'info' | 'success' | 'warning';
  timestamp: string;
}

interface MultiUserState {
  isLoggedIn: boolean;
  name: string | null;
  role: string | null;
}

interface MultiCartState {
  items: CartEntry[];
  totalAmount: number;
}

interface MultiNotificationState {
  items: NotificationEntry[];
}

const userInitial: MultiUserState = {
  isLoggedIn: false,
  name: null,
  role: null,
};

const cartInitial: MultiCartState = {
  items: [],
  totalAmount: 0,
};

const notificationInitial: MultiNotificationState = {
  items: [],
};

const recalcTotal = (items: CartEntry[]) =>
  items.reduce((sum, entry) => sum + entry.price * entry.qty, 0);

const multiUserSlice = createSlice({
  name: 'multiUser',
  initialState: userInitial,
  reducers: {
    loginUser: (
      state,
      action: PayloadAction<{ name: string; role: string }>
    ) => {
      state.isLoggedIn = true;
      state.name = action.payload.name;
      state.role = action.payload.role;
    },
    logoutUser: () => userInitial,
  },
});

const multiCartSlice = createSlice({
  name: 'multiCart',
  initialState: cartInitial,
  reducers: {
    addToCart: (state, action: PayloadAction<DemoProduct>) => {
      const existing = state.items.find((i) => i.id === action.payload.id);
      if (existing) {
        existing.qty += 1;
      } else {
        state.items.push({ ...action.payload, qty: 1 });
      }
      state.totalAmount = recalcTotal(state.items);
    },
    removeFromCart: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((i) => i.id !== action.payload);
      state.totalAmount = recalcTotal(state.items);
    },
    clearCart: () => cartInitial,
  },
});

const multiNotificationSlice = createSlice({
  name: 'multiNotifications',
  initialState: notificationInitial,
  reducers: {
    pushNotification: (
      state,
      action: PayloadAction<{
        message: string;
        kind: NotificationEntry['kind'];
      }>
    ) => {
      state.items.unshift({
        id: `n-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
        message: action.payload.message,
        kind: action.payload.kind,
        timestamp: formatTimestamp(),
      });
      if (state.items.length > 8) {
        state.items.pop();
      }
    },
    clearNotifications: () => notificationInitial,
  },
});

export const { loginUser, logoutUser } = multiUserSlice.actions;
export const { addToCart, removeFromCart, clearCart } = multiCartSlice.actions;
export const { pushNotification, clearNotifications } =
  multiNotificationSlice.actions;

export const multiUserReducer = multiUserSlice.reducer;
export const multiCartReducer = multiCartSlice.reducer;
export const multiNotificationReducer = multiNotificationSlice.reducer;
