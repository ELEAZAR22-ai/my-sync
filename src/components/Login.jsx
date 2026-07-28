// src/components/Login.jsx
import React, { useState } from 'react';
import './Login.css';

function Login({ onLogin }) {
    const [role, setRole] = useState('Doctor');

    const handleSubmit = (e) => {
        e.preventDefault();
        // Passes the selected role up to App.js to set the user state
        onLogin(role);
    };

    return (
        <div className="login-wrapper">
            <div className="glass-card login-card">
                <div className="login-header">
                    <span className="logo-icon">⚕️</span>
                    <h2>Surgi<span>Record</span></h2>
                    <p>Clinical System Authentication</p>
                </div>

                <form onSubmit={handleSubmit} className="login-form">
                    <div className="input-group">
                        <label>Staff ID / Username</label>
                        <input type="staff_id" required placeholder="Enter Staff ID" />
                    </div>

                    <div className="input-group">
                        <label>Password</label>
                        <input type="password_hash" required placeholder="••••••••" />
                    </div>

                    <div className="input-group">
                        <label>Access Role</label>
                        <select value={role} onChange={(e) => setRole(e.target.value)}>
                            <option value="Admin">Admin</option>
                            <option value="Doctor">Doctor</option>
                            <option value="Nurse">Nurse</option>
                        </select>
                    </div>

                    <button type="submit" className="btn-primary btn-login">Secure Login</button>
                </form>
            </div>
        </div>
    );
}

export default Login;