import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import DotGridBackground from './components/layout/DotGridBackground';
import Navbar from './components/layout/Navbar';

// Placeholder Pages
const LandingPage = () => (
  <div style={{ padding: '2rem', textAlign: 'center' }}>
    <h1 style={{ fontSize: '3rem', fontWeight: 700, marginBottom: '1rem' }}>
      Welcome to <span style={{ color: 'var(--primary-color)' }}>Putyukan</span>
    </h1>
    <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1.2rem' }}>
      Select a project from the dropdown or create a new one to get started.
    </p>
  </div>
);

const AuthPage = () => (
  <div style={{ padding: '2rem', display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
    <div className="glass-panel" style={{ padding: '2rem', width: '100%', maxWidth: '400px' }}>
      <h2>Login</h2>
      <p>Authentication coming soon...</p>
    </div>
  </div>
);

function App() {
  // We will replace this with real auth state later
  const isAuthenticated = true;

  return (
    <BrowserRouter>
      <DotGridBackground>
        {isAuthenticated && <Navbar />}
        <main style={{ flex: 1 }}>
          <Routes>
            <Route path="/login" element={<AuthPage />} />
            <Route 
              path="/" 
              element={isAuthenticated ? <LandingPage /> : <Navigate to="/login" />} 
            />
          </Routes>
        </main>
      </DotGridBackground>
    </BrowserRouter>
  );
}

export default App;
