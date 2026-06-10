import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login_UI from './components/layout/Login_UI';
import Navbar from './components/layout/Navbar';
import LoginView from './views/LoginView';

// Placeholder Views for the Project Management Platform
const DashboardView = () => (
  <div style={{ padding: '2rem', position: 'relative', zIndex: 10 }}>
    <h2>Your Boards</h2>
    <p style={{ color: 'var(--text-secondary)' }}>Default workspace for the Putyukan team.</p>
    {/* Will replace with actual boards grid later */}
  </div>
);

const SettingsView = () => (
  <div style={{ padding: '2rem', position: 'relative', zIndex: 10 }}>
    <h2>Desk Settings</h2>
    <p style={{ color: 'var(--text-secondary)' }}>Configure identity, branding, and team access</p>
  </div>
);

function App() {
  // Temporary auth state
  const isAuthenticated = false; // Set to false to show login by default for now
  
  // Theme state
  const [theme, setTheme] = React.useState('light'); // default to light to match new design base
  
  React.useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);
  
  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  return (
    <BrowserRouter>
      <div style={{ position: 'relative', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Login_UI theme={theme} />
        
        {/* Theme Toggle Button - Floating top right */}
        <button 
          onClick={toggleTheme}
          style={{
            position: 'absolute',
            top: '1rem',
            right: '1rem',
            zIndex: 100,
            background: 'var(--panel-bg)',
            border: '1px solid var(--border-color)',
            borderRadius: '50%',
            width: '40px',
            height: '40px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            color: 'var(--text-primary)',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
          }}
          title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
        >
          <span className="material-icons">
            {theme === 'light' ? 'dark_mode' : 'light_mode'}
          </span>
        </button>

        {isAuthenticated && <Navbar />}
        <main style={{ flex: 1, display: 'flex', flexDirection: 'column', zIndex: 10 }}>
          <Routes>
            <Route path="/login" element={<LoginView />} />
            
            {/* Protected Routes */}
            <Route path="/" element={isAuthenticated ? <DashboardView /> : <Navigate to="/login" />} />
            <Route path="/boards" element={isAuthenticated ? <DashboardView /> : <Navigate to="/login" />} />
            <Route path="/settings" element={isAuthenticated ? <SettingsView /> : <Navigate to="/login" />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
