// Core data types for time series visualization

export interface TimeSeriesDataPoint {
  timestamp: number;
  value: number;
  metadata?: Record<string, any>;
}

export interface TimeSeriesData {
  id: string;
  name: string;
  description?: string;
  unit?: string;
  color?: string;
  data: TimeSeriesDataPoint[];
}

export interface GeospatialDataPoint {
  id: string;
  latitude: number;
  longitude: number;
  timestamp: number;
  value: number;
  properties?: Record<string, any>;
}

export interface KafkaMessage {
  topic: string;
  partition: number;
  offset: string;
  timestamp: number;
  key?: string;
  value: any;
  headers?: Record<string, string>;
}

export interface SocketEvent {
  type: 'data' | 'error' | 'connection' | 'disconnect';
  payload: any;
  timestamp: number;
}

// Chart configuration types
export interface ChartConfig {
  type: 'line' | 'bar' | 'area' | 'scatter';
  width: number;
  height: number;
  margin: {
    top: number;
    right: number;
    bottom: number;
    left: number;
  };
  xAxis: AxisConfig;
  yAxis: AxisConfig;
  showGrid?: boolean;
  showLegend?: boolean;
  animation?: boolean;
}

export interface AxisConfig {
  label?: string;
  domain?: [number, number];
  tickCount?: number;
  tickFormat?: string;
  scale: 'linear' | 'log' | 'time';
}

// Map configuration types
export interface MapConfig {
  center: [number, number];
  zoom: number;
  minZoom?: number;
  maxZoom?: number;
  tileLayer: string;
  attribution?: string;
}

export interface MapLayer {
  id: string;
  name: string;
  type: 'markers' | 'heatmap' | 'choropleth';
  data: GeospatialDataPoint[];
  visible: boolean;
  style?: Record<string, any>;
}

// Dashboard types
export interface Widget {
  id: string;
  type: 'chart' | 'map' | 'metric' | 'table';
  title: string;
  position: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
  config: ChartConfig | MapConfig | MetricConfig | TableConfig;
  dataSource: string;
}

export interface MetricConfig {
  value: number;
  unit?: string;
  format?: string;
  threshold?: {
    warning: number;
    critical: number;
  };
  trend?: 'up' | 'down' | 'stable';
}

export interface TableConfig {
  columns: TableColumn[];
  sortable?: boolean;
  filterable?: boolean;
  pagination?: boolean;
  pageSize?: number;
}

export interface TableColumn {
  key: string;
  label: string;
  type: 'string' | 'number' | 'date' | 'boolean';
  sortable?: boolean;
  filterable?: boolean;
  format?: string;
}

// Redux state types
export interface RootState {
  data: DataState;
  ui: UIState;
  kafka: KafkaState;
  socket: SocketState;
}

export interface DataState {
  timeSeries: Record<string, TimeSeriesData>;
  geospatial: Record<string, GeospatialDataPoint[]>;
  loading: boolean;
  error: string | null;
  lastUpdated: number | null;
}

export interface UIState {
  theme: 'light' | 'dark';
  sidebarOpen: boolean;
  selectedTimeRange: TimeRange;
  selectedDataSources: string[];
  dashboardLayout: Widget[];
}

export interface KafkaState {
  connected: boolean;
  topics: string[];
  consumers: Record<string, KafkaConsumerState>;
  error: string | null;
}

export interface KafkaConsumerState {
  topic: string;
  groupId: string;
  running: boolean;
  lastMessage: KafkaMessage | null;
  messageCount: number;
  error: string | null;
}

export interface SocketState {
  connected: boolean;
  reconnecting: boolean;
  error: string | null;
  events: SocketEvent[];
}

// Utility types
export interface TimeRange {
  start: number;
  end: number;
  label?: string;
}

export interface DataFilter {
  field: string;
  operator: 'eq' | 'ne' | 'gt' | 'gte' | 'lt' | 'lte' | 'in' | 'nin';
  value: any;
}

export interface SortConfig {
  field: string;
  direction: 'asc' | 'desc';
}

// API response types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  timestamp: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  hasNext: boolean;
  hasPrev: boolean;
}

// Hook types
export interface UseTimeSeriesOptions {
  dataSource: string;
  timeRange?: TimeRange;
  refreshInterval?: number;
  filters?: DataFilter[];
}

export interface UseKafkaConsumerOptions {
  topic: string;
  groupId: string;
  autoStart?: boolean;
  onMessage?: (message: KafkaMessage) => void;
  onError?: (error: Error) => void;
}

export interface UseSocketOptions {
  url?: string;
  autoConnect?: boolean;
  reconnection?: boolean;
  reconnectionAttempts?: number;
  reconnectionDelay?: number;
}

// Component prop types
export interface ChartProps {
  data: TimeSeriesData[];
  config: ChartConfig;
  onDataPointClick?: (point: TimeSeriesDataPoint) => void;
  onZoom?: (domain: [number, number]) => void;
  className?: string;
}

export interface MapProps {
  config: MapConfig;
  layers: MapLayer[];
  onMarkerClick?: (point: GeospatialDataPoint) => void;
  onBoundsChange?: (bounds: [[number, number], [number, number]]) => void;
  className?: string;
}

export interface DashboardProps {
  widgets: Widget[];
  onWidgetUpdate?: (widget: Widget) => void;
  onWidgetDelete?: (widgetId: string) => void;
  onLayoutChange?: (layout: Widget[]) => void;
  editable?: boolean;
}

// Error types
export class KafkaError extends Error {
  constructor(
    message: string,
    public code: string,
    public topic?: string
  ) {
    super(message);
    this.name = 'KafkaError';
  }
}

export class SocketError extends Error {
  constructor(
    message: string,
    public code: string,
    public event?: string
  ) {
    super(message);
    this.name = 'SocketError';
  }
}

export class DataError extends Error {
  constructor(
    message: string,
    public code: string,
    public dataSource?: string
  ) {
    super(message);
    this.name = 'DataError';
  }
}
