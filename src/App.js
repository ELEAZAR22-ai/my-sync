// src/App.js
import React, { useState } from 'react';
import CaseTable from './components/CaseTable';
import './App.css';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import CaseForm from './components/CaseForm';
import Login from './components/Login'; // New import



function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState('');
  const [currentView, setCurrentView] = useState('dashboard');

  if (!isAuthenticated) {
    // Renders the new Login component and passes state handlers
    return (
      <Login onLogin={(role) => {
        setUserRole(role);
        setIsAuthenticated(true);
      }} />
    );
  }

  return (
    <div className="app-container">
      <Header
        setView={setCurrentView}
        userRole={userRole}
        onLogout={() => {
          setIsAuthenticated(false);
          setUserRole('');
        }}
      />
      <main className="main-content">
        {currentView === 'dashboard' && <Dashboard setView={setCurrentView} />}
        {currentView === 'newCase' && <CaseForm setView={setCurrentView} />}
        {currentView === 'records' && <CaseTable />}
      </main>
    </div>
  );
}

export default App;