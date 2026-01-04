import { Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import RealTimeMap from './pages/RealTimeMap';
import Incidents from './pages/Incidents';
import Activity from './pages/Activity';
import Rangers from './pages/Rangers';
import './App.css';

function App() {
  const getPageTitle = (pathname) => {
    const titles = {
      '/': 'Dashboard',
      '/map': 'Real-Time Map',
      '/incidents': 'Incident Management',
      '/activity': 'Activity Log',
      '/rangers': 'Rangers',
      '/settings': 'Settings',
      '/help': 'Help & Support'
    };
    return titles[pathname] || 'Atlas Guard';
  };

  return (
    <div className="app">
      <Sidebar />
      <main className="main-content">
        <Header title={getPageTitle(window.location.pathname)} />
        <div className="page-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/map" element={<RealTimeMap />} />
            <Route path="/incidents" element={<Incidents />} />
            <Route path="/activity" element={<Activity />} />
            <Route path="/rangers" element={<Rangers />} />
            <Route path="/settings" element={<SettingsPlaceholder />} />
            <Route path="/help" element={<HelpPlaceholder />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}

// Placeholder components for settings and help
function SettingsPlaceholder() {
  return (
    <div className="placeholder-page">
      <h1>Settings</h1>
      <p>System configuration and preferences</p>
      <div className="placeholder-content">
        <div className="settings-section">
          <h3>General Settings</h3>
          <div className="setting-item">
            <span>Language</span>
            <select className="select">
              <option>French</option>
              <option>English</option>
              <option>Arabic</option>
            </select>
          </div>
          <div className="setting-item">
            <span>Theme</span>
            <select className="select">
              <option>Dark Mode</option>
              <option>Light Mode</option>
            </select>
          </div>
          <div className="setting-item">
            <span>Notifications</span>
            <label className="toggle">
              <input type="checkbox" defaultChecked />
              <span className="toggle-slider"></span>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}

function HelpPlaceholder() {
  return (
    <div className="placeholder-page">
      <h1>Help & Support</h1>
      <p>Documentation and assistance</p>
      <div className="placeholder-content">
        <div className="help-cards">
          <div className="help-card">
            <h3>Documentation</h3>
            <p>Read the full system documentation</p>
          </div>
          <div className="help-card">
            <h3>Video Tutorials</h3>
            <p>Watch step-by-step guides</p>
          </div>
          <div className="help-card">
            <h3>Contact Support</h3>
            <p>Get help from our team</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
