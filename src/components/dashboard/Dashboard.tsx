import React from 'react';
import { useAppSelector } from '../../store';

const Dashboard: React.FC = () => {
  const { loading, error } = useAppSelector((state) => state.data);
  const { connected: socketConnected } = useAppSelector((state) => state.socket);
  const { connected: kafkaConnected } = useAppSelector((state) => state.kafka);

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1 className="dashboard-title">Real-Time Time Series Dashboard</h1>
        <p className="dashboard-subtitle">
          Monitor and visualize your Kafka data streams in real-time
        </p>
        
        <div className="dashboard-controls">
          <div className="connection-status">
            <div className={`status-dot ${socketConnected ? 'connected' : 'disconnected'}`}></div>
            <span>WebSocket: {socketConnected ? 'Connected' : 'Disconnected'}</span>
          </div>
          
          <div className="connection-status">
            <div className={`status-dot ${kafkaConnected ? 'connected' : 'disconnected'}`}></div>
            <span>Kafka: {kafkaConnected ? 'Connected' : 'Disconnected'}</span>
          </div>
          
          <button className="btn btn-primary">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 4V1L8 5l4 4V6c3.31 0 6 2.69 6 6 0 1.01-.25 1.97-.7 2.8l1.46 1.46C19.54 15.03 20 13.57 20 12c0-4.42-3.58-8-8-8zm0 14c-3.31 0-6-2.69-6-6 0-1.01.25-1.97.7-2.8L5.24 7.74C4.46 8.97 4 10.43 4 12c0 4.42 3.58 8 8 8v3l4-4-4-4v3z" />
            </svg>
            Refresh Data
          </button>
          
          <button className="btn btn-secondary">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" />
            </svg>
            Add Widget
          </button>
        </div>
      </div>

      {error && (
        <div className="card">
          <div className="card-body">
            <div className="chart-error">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
              </svg>
              <h3>Error Loading Data</h3>
              <p>{error}</p>
            </div>
          </div>
        </div>
      )}

      {/* Sample Widgets */}
      <div className="widget">
        <div className="widget-header">
          <h3 className="widget-title">Time Series Chart</h3>
          <div className="widget-actions">
            <button className="btn btn-secondary" style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem' }}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" />
              </svg>
            </button>
          </div>
        </div>
        <div className="widget-content">
          <div className="chart-container">
            {loading ? (
              <div className="chart-loading">
                <div className="spinner"></div>
                <span>Loading chart data...</span>
              </div>
            ) : (
              <div className="chart-loading">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M16 6l2.29 2.29-4.88 4.88-4-4L2 16.59 3.41 18l6-6 4 4 6.3-6.29L22 12V6z" />
                </svg>
                <p>Chart will appear here when data is available</p>
                <p className="text-sm text-secondary">Connect to Kafka to see real-time data</p>
              </div>
            )}
          </div>
        </div>
        <div className="widget-footer">
          Last updated: {new Date().toLocaleTimeString()}
        </div>
      </div>

      <div className="widget">
        <div className="widget-header">
          <h3 className="widget-title">Geospatial Map</h3>
          <div className="widget-actions">
            <button className="btn btn-secondary" style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem' }}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" />
              </svg>
            </button>
          </div>
        </div>
        <div className="widget-content">
          <div className="map-container">
            <div className="chart-loading">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
              </svg>
              <p>Interactive map will appear here</p>
              <p className="text-sm text-secondary">Geospatial data visualization</p>
            </div>
          </div>
        </div>
        <div className="widget-footer">
          Map data from OpenStreetMap
        </div>
      </div>

      <div className="widget">
        <div className="widget-header">
          <h3 className="widget-title">Real-time Metrics</h3>
          <div className="widget-actions">
            <button className="btn btn-secondary" style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem' }}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" />
              </svg>
            </button>
          </div>
        </div>
        <div className="widget-content">
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">0</div>
              <div className="text-sm text-secondary">Messages/sec</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-success">0</div>
              <div className="text-sm text-secondary">Active Topics</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-warning">0</div>
              <div className="text-sm text-secondary">Data Points</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-info">0ms</div>
              <div className="text-sm text-secondary">Avg Latency</div>
            </div>
          </div>
        </div>
        <div className="widget-footer">
          Metrics updated in real-time
        </div>
      </div>

      <div className="widget">
        <div className="widget-header">
          <h3 className="widget-title">Kafka Consumer Status</h3>
          <div className="widget-actions">
            <button className="btn btn-secondary" style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem' }}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" />
              </svg>
            </button>
          </div>
        </div>
        <div className="widget-content">
          <div className="chart-loading">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
            <p>No active consumers</p>
            <p className="text-sm text-secondary">Start consuming Kafka topics to see status</p>
          </div>
        </div>
        <div className="widget-footer">
          Consumer management and monitoring
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
