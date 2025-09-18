import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { UIState, TimeRange, Widget } from '../../types';

const initialState: UIState = {
  theme: 'light',
  sidebarOpen: true,
  selectedTimeRange: {
    start: Date.now() - 24 * 60 * 60 * 1000, // Last 24 hours
    end: Date.now(),
    label: 'Last 24 hours',
  },
  selectedDataSources: [],
  dashboardLayout: [],
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleTheme: (state) => {
      state.theme = state.theme === 'light' ? 'dark' : 'light';
    },
    setTheme: (state, action: PayloadAction<'light' | 'dark'>) => {
      state.theme = action.payload;
    },
    toggleSidebar: (state) => {
      state.sidebarOpen = !state.sidebarOpen;
    },
    setSidebarOpen: (state, action: PayloadAction<boolean>) => {
      state.sidebarOpen = action.payload;
    },
    setTimeRange: (state, action: PayloadAction<TimeRange>) => {
      state.selectedTimeRange = action.payload;
    },
    setDataSources: (state, action: PayloadAction<string[]>) => {
      state.selectedDataSources = action.payload;
    },
    addDataSource: (state, action: PayloadAction<string>) => {
      if (!state.selectedDataSources.includes(action.payload)) {
        state.selectedDataSources.push(action.payload);
      }
    },
    removeDataSource: (state, action: PayloadAction<string>) => {
      state.selectedDataSources = state.selectedDataSources.filter(
        (source) => source !== action.payload
      );
    },
    setDashboardLayout: (state, action: PayloadAction<Widget[]>) => {
      state.dashboardLayout = action.payload;
    },
    addWidget: (state, action: PayloadAction<Widget>) => {
      state.dashboardLayout.push(action.payload);
    },
    updateWidget: (state, action: PayloadAction<Widget>) => {
      const index = state.dashboardLayout.findIndex(
        (widget) => widget.id === action.payload.id
      );
      if (index !== -1) {
        state.dashboardLayout[index] = action.payload;
      }
    },
    removeWidget: (state, action: PayloadAction<string>) => {
      state.dashboardLayout = state.dashboardLayout.filter(
        (widget) => widget.id !== action.payload
      );
    },
  },
});

export const {
  toggleTheme,
  setTheme,
  toggleSidebar,
  setSidebarOpen,
  setTimeRange,
  setDataSources,
  addDataSource,
  removeDataSource,
  setDashboardLayout,
  addWidget,
  updateWidget,
  removeWidget,
} = uiSlice.actions;

export default uiSlice.reducer;
