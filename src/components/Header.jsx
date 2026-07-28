// src/components/Header.jsx
import React from 'react';
import './Header.css';

function Header({ setView, userRole, onLogout }) {
    return (
        <header className="main-header glass-card">
            <div className="header-brand" onClick={() => setView('dashboard')}>
                <div className="logo-icon">⚕️</div>
                <h1>Surgi<span>Record</span></h1>
            </div>

            <nav className="header-nav">
                <button className="nav-btn" onClick={() => setView('dashboard')}>Dashboard</button>
                <button className="nav-btn highlight" onClick={() => setView('newCase')}>+ New Surgery</button>
            </nav>

            <div className="header-profile">
                <div className="user-badge">
                    <span className="role-indicator">{userRole}</span>
                </div>
                <button className="btn-logout" onClick={onLogout}>Logout</button>
            </div>
        </header>
    );
}

export default Header;