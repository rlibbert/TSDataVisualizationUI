import React from 'react';
import { Provider } from 'react-redux';
import { store } from './store';
import Dashboard from './components/dashboard/Dashboard';
import Header from './components/common/Header';
import Sidebar from './components/common/Sidebar';
import { useAppSelector } from './store';
import './App.css';

const AppContent: React.FC = () => {
  const { theme, sidebarOpen } = useAppSelector((state) => state.ui);

  return (
    <div className={`app ${theme}`} data-theme={theme}>
      <Header />
      <div className="app-body">
        <Sidebar isOpen={sidebarOpen} />
        <main className={`main-content ${sidebarOpen ? 'sidebar-open' : 'sidebar-closed'}`}>
          <Dashboard />
        </main>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
};

export default App;
