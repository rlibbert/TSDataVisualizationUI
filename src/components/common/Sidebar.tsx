import React from 'react';
import { useAppSelector } from '../../store';

interface SidebarProps {
  isOpen: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen }) => {
  const { selectedDataSources } = useAppSelector((state) => state.ui);
  const { topics } = useAppSelector((state) => state.kafka);

  return (
    <aside className={`sidebar ${!isOpen ? 'closed' : ''}`}>
      <div className="sidebar-header">
        <h2 className="text-lg font-semibold">Controls</h2>
      </div>
      
      <div className="sidebar-content">
        <div className="sidebar-section">
          <h3 className="sidebar-section-title">Data Sources</h3>
          <div className="space-y-2">
            {selectedDataSources.length === 0 ? (
              <p className="text-sm text-secondary">No data sources selected</p>
            ) : (
              selectedDataSources.map((source) => (
                <div key={source} className="sidebar-item">
                  <div className="sidebar-item-icon">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                    </svg>
                  </div>
                  <span className="sidebar-item-text">{source}</span>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="sidebar-section">
          <h3 className="sidebar-section-title">Kafka Topics</h3>
          <div className="space-y-2">
            {topics.length === 0 ? (
              <p className="text-sm text-secondary">No topics available</p>
            ) : (
              topics.map((topic) => (
                <div key={topic} className="sidebar-item">
                  <div className="sidebar-item-icon">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  </div>
                  <span className="sidebar-item-text">{topic}</span>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="sidebar-section">
          <h3 className="sidebar-section-title">Time Range</h3>
          <div className="space-y-2">
            <button className="sidebar-item w-full">
              <div className="sidebar-item-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" />
                  <path d="M12.5 7H11v6l5.25 3.15.75-1.23-4.5-2.67z" />
                </svg>
              </div>
              <span className="sidebar-item-text">Last 24 hours</span>
            </button>
            <button className="sidebar-item w-full">
              <div className="sidebar-item-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" />
                  <path d="M12.5 7H11v6l5.25 3.15.75-1.23-4.5-2.67z" />
                </svg>
              </div>
              <span className="sidebar-item-text">Last 7 days</span>
            </button>
            <button className="sidebar-item w-full">
              <div className="sidebar-item-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" />
                  <path d="M12.5 7H11v6l5.25 3.15.75-1.23-4.5-2.67z" />
                </svg>
              </div>
              <span className="sidebar-item-text">Last 30 days</span>
            </button>
          </div>
        </div>

        <div className="sidebar-section">
          <h3 className="sidebar-section-title">Visualization</h3>
          <div className="space-y-2">
            <button className="sidebar-item w-full active">
              <div className="sidebar-item-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z" />
                </svg>
              </div>
              <span className="sidebar-item-text">Dashboard</span>
            </button>
            <button className="sidebar-item w-full">
              <div className="sidebar-item-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M16 6l2.29 2.29-4.88 4.88-4-4L2 16.59 3.41 18l6-6 4 4 6.3-6.29L22 12V6z" />
                </svg>
              </div>
              <span className="sidebar-item-text">Charts</span>
            </button>
            <button className="sidebar-item w-full">
              <div className="sidebar-item-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                </svg>
              </div>
              <span className="sidebar-item-text">Maps</span>
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
