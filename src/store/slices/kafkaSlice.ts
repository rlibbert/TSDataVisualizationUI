import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { KafkaState, KafkaConsumerState, KafkaMessage } from '../../types';

const initialState: KafkaState = {
  connected: false,
  topics: [],
  consumers: {},
  error: null,
};

const kafkaSlice = createSlice({
  name: 'kafka',
  initialState,
  reducers: {
    setConnected: (state, action: PayloadAction<boolean>) => {
      state.connected = action.payload;
      if (action.payload) {
        state.error = null;
      }
    },
    setTopics: (state, action: PayloadAction<string[]>) => {
      state.topics = action.payload;
    },
    addTopic: (state, action: PayloadAction<string>) => {
      if (!state.topics.includes(action.payload)) {
        state.topics.push(action.payload);
      }
    },
    removeTopic: (state, action: PayloadAction<string>) => {
      state.topics = state.topics.filter(topic => topic !== action.payload);
    },
    setConsumer: (state, action: PayloadAction<{ key: string; consumer: KafkaConsumerState }>) => {
      const { key, consumer } = action.payload;
      state.consumers[key] = consumer;
    },
    updateConsumer: (state, action: PayloadAction<{ key: string; updates: Partial<KafkaConsumerState> }>) => {
      const { key, updates } = action.payload;
      if (state.consumers[key]) {
        state.consumers[key] = { ...state.consumers[key], ...updates };
      }
    },
    removeConsumer: (state, action: PayloadAction<string>) => {
      delete state.consumers[action.payload];
    },
    setConsumerRunning: (state, action: PayloadAction<{ key: string; running: boolean }>) => {
      const { key, running } = action.payload;
      if (state.consumers[key]) {
        state.consumers[key].running = running;
      }
    },
    setLastMessage: (state, action: PayloadAction<{ key: string; message: KafkaMessage }>) => {
      const { key, message } = action.payload;
      if (state.consumers[key]) {
        state.consumers[key].lastMessage = message;
        state.consumers[key].messageCount += 1;
      }
    },
    incrementMessageCount: (state, action: PayloadAction<string>) => {
      if (state.consumers[action.payload]) {
        state.consumers[action.payload].messageCount += 1;
      }
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    setConsumerError: (state, action: PayloadAction<{ key: string; error: string | null }>) => {
      const { key, error } = action.payload;
      if (state.consumers[key]) {
        state.consumers[key].error = error;
      }
    },
    clearError: (state) => {
      state.error = null;
    },
    clearConsumerError: (state, action: PayloadAction<string>) => {
      if (state.consumers[action.payload]) {
        state.consumers[action.payload].error = null;
      }
    },
    resetConsumers: (state) => {
      state.consumers = {};
    },
  },
});

export const {
  setConnected,
  setTopics,
  addTopic,
  removeTopic,
  setConsumer,
  updateConsumer,
  removeConsumer,
  setConsumerRunning,
  setLastMessage,
  incrementMessageCount,
  setError,
  setConsumerError,
  clearError,
  clearConsumerError,
  resetConsumers,
} = kafkaSlice.actions;

export default kafkaSlice.reducer;
