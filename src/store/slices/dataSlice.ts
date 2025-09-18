import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import type { DataState, TimeSeriesData, GeospatialDataPoint } from '../../types';

// Async thunks for data operations
export const fetchTimeSeriesData = createAsyncThunk(
  'data/fetchTimeSeries',
  async (dataSource: string) => {
    // This will be implemented with actual API calls
    const response = await fetch(`/api/timeseries/${dataSource}`);
    if (!response.ok) {
      throw new Error('Failed to fetch time series data');
    }
    return response.json();
  }
);

export const fetchGeospatialData = createAsyncThunk(
  'data/fetchGeospatial',
  async (dataSource: string) => {
    // This will be implemented with actual API calls
    const response = await fetch(`/api/geospatial/${dataSource}`);
    if (!response.ok) {
      throw new Error('Failed to fetch geospatial data');
    }
    return response.json();
  }
);

const initialState: DataState = {
  timeSeries: {},
  geospatial: {},
  loading: false,
  error: null,
  lastUpdated: null,
};

const dataSlice = createSlice({
  name: 'data',
  initialState,
  reducers: {
    addTimeSeriesData: (state, action: PayloadAction<TimeSeriesData>) => {
      state.timeSeries[action.payload.id] = action.payload;
      state.lastUpdated = Date.now();
    },
    updateTimeSeriesData: (state, action: PayloadAction<{ id: string; data: TimeSeriesData }>) => {
      const { id, data } = action.payload;
      if (state.timeSeries[id]) {
        state.timeSeries[id] = { ...state.timeSeries[id], ...data };
        state.lastUpdated = Date.now();
      }
    },
    removeTimeSeriesData: (state, action: PayloadAction<string>) => {
      delete state.timeSeries[action.payload];
      state.lastUpdated = Date.now();
    },
    addGeospatialData: (state, action: PayloadAction<{ id: string; data: GeospatialDataPoint[] }>) => {
      const { id, data } = action.payload;
      state.geospatial[id] = data;
      state.lastUpdated = Date.now();
    },
    updateGeospatialData: (state, action: PayloadAction<{ id: string; data: GeospatialDataPoint[] }>) => {
      const { id, data } = action.payload;
      state.geospatial[id] = data;
      state.lastUpdated = Date.now();
    },
    removeGeospatialData: (state, action: PayloadAction<string>) => {
      delete state.geospatial[action.payload];
      state.lastUpdated = Date.now();
    },
    clearAllData: (state) => {
      state.timeSeries = {};
      state.geospatial = {};
      state.lastUpdated = Date.now();
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch time series data
      .addCase(fetchTimeSeriesData.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTimeSeriesData.fulfilled, (state, action) => {
        state.loading = false;
        state.timeSeries[action.meta.arg] = action.payload;
        state.lastUpdated = Date.now();
      })
      .addCase(fetchTimeSeriesData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch time series data';
      })
      // Fetch geospatial data
      .addCase(fetchGeospatialData.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchGeospatialData.fulfilled, (state, action) => {
        state.loading = false;
        state.geospatial[action.meta.arg] = action.payload;
        state.lastUpdated = Date.now();
      })
      .addCase(fetchGeospatialData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch geospatial data';
      });
  },
});

export const {
  addTimeSeriesData,
  updateTimeSeriesData,
  removeTimeSeriesData,
  addGeospatialData,
  updateGeospatialData,
  removeGeospatialData,
  clearAllData,
  setError,
  clearError,
} = dataSlice.actions;

export default dataSlice.reducer;
