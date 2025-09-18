import { configureStore } from '@reduxjs/toolkit';
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';
import dataReducer from './slices/dataSlice';
import uiReducer from './slices/uiSlice';
import kafkaReducer from './slices/kafkaSlice';
import socketReducer from './slices/socketSlice';
import type { RootState } from '../types';

export const store = configureStore({
  reducer: {
    data: dataReducer,
    ui: uiReducer,
    kafka: kafkaReducer,
    socket: socketReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['socket/addEvent'],
        ignoredPaths: ['socket.events'],
      },
    }),
  devTools: process.env.NODE_ENV !== 'production',
});

export type AppDispatch = typeof store.dispatch;
export type AppRootState = ReturnType<typeof store.getState>;

// Typed hooks
export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

export default store;
