import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import DotGridBackground from './components/layout/DotGridBackground';
import Navbar from './components/layout/Navbar';
import LoginView from './views/LoginView';

// Placeholder Views for the Project Management Platform
const DashboardView = () => (
  <div style={{ padding: '2rem' }}>
    <h2>Your Boards</h2>
    <p style={{ color: 'var(--text-secondary)' }}>Default workspace for the Putyukan team.</p>
    {/* Will replace with actual boards grid later */}
  </div>
);

const SettingsView = () => (
  <div style={{ padding: '2rem' }}>
    <h2>Desk Settings</h2>
    <p style={{ color: 'var(--text-secondary)' }}>Configure identity, branding, and team access</p>
  </div>
);

function App() {
  // Temporary auth state
  const isAuthenticated = false; // Set to false to show login by default for now

  return (
    <BrowserRouter>
      <DotGridBackground>
        {isAuthenticated && <Navbar />}
        <main style={{ flex: 1, height: '100vh', display: 'flex', flexDirection: 'column' }}>
          <Routes>
            <Route path="/login" element={<LoginView />} />
            
            {/* Protected Routes */}
            <Route path="/" element={isAuthenticated ? <DashboardView /> : <Navigate to="/login" />} />
            <Route path="/boards" element={isAuthenticated ? <DashboardView /> : <Navigate to="/login" />} />
            <Route path="/settings" element={isAuthenticated ? <SettingsView /> : <Navigate to="/login" />} />
          </Routes>
        </main>
      </DotGridBackground>
    </BrowserRouter>
  );
}

export default App;
