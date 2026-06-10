import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import GenerativeMountainScene from './components/layout/GenerativeMountainScene';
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

  return (
    <BrowserRouter>
      <div style={{ position: 'relative', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <GenerativeMountainScene />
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
