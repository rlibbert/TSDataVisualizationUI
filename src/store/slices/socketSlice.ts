import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { SocketState, SocketEvent } from '../../types';

const initialState: SocketState = {
  connected: false,
  reconnecting: false,
  error: null,
  events: [],
};

const socketSlice = createSlice({
  name: 'socket',
  initialState,
  reducers: {
    setConnected: (state, action: PayloadAction<boolean>) => {
      state.connected = action.payload;
      state.reconnecting = false;
      if (action.payload) {
        state.error = null;
      }
    },
    setReconnecting: (state, action: PayloadAction<boolean>) => {
      state.reconnecting = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    addEvent: (state, action: PayloadAction<SocketEvent>) => {
      state.events.push(action.payload);
      // Keep only the last 100 events to prevent memory issues
      if (state.events.length > 100) {
        state.events = state.events.slice(-100);
      }
    },
    clearEvents: (state) => {
      state.events = [];
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const {
  setConnected,
  setReconnecting,
  setError,
  addEvent,
  clearEvents,
  clearError,
} = socketSlice.actions;

export default socketSlice.reducer;
