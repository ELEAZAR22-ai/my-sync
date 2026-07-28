// src/components/Dashboard.jsx
import React from 'react';
import './Dashboard.css';

function Dashboard({ setView }) {
    return (
        <div className="dashboard-wrapper">
            <div className="dashboard-header">
                <h2>Clinical Overview</h2>
                <p>Monitor daily surgical metrics, active reminders, and patient recovery status.</p>
            </div>

            {/* Top Level Statistics Grid */}
            <div className="stats-grid">
                <div className="glass-card stat-card">
                    <h3>Total Surgeries</h3>
                    <p className="stat-number">124</p>
                    <span className="trend positive">↑ 8% this month</span>
                </div>
                <div className="glass-card stat-card">
                    <h3>Pending Follow-ups</h3>
                    <p className="stat-number alert">12</p>
                    <span className="trend negative">Requires attention</span>
                </div>
                <div className="glass-card stat-card">
                    <h3>Active Reminders</h3>
                    <p className="stat-number">28</p>
                    <span className="trend neutral">On schedule</span>
                </div>
            </div>

            {/* Recent Cases Data Table */}
            <div className="glass-card table-card">
                <div className="card-header">
                    <h3>Recent Surgical Records</h3>
                    <button className="btn-primary btn-small" onClick={() => setView('newCase')}>
                        + Log New Case
                    </button>
                </div>

                <div className="table-responsive">
                    <table className="clinical-table">
                        <thead>
                            <tr>
                                <th>Patient ID</th>
                                <th>Procedure</th>
                                <th>Surgeon</th>
                                <th>Date</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {/* Mock Data - Will be replaced by PHP/MySQL fetch later */}
                            <tr>
                                <td>PT-40291</td>
                                <td>Appendectomy</td>
                                <td>Dr. Smith</td>
                                <td>2026-07-26</td>
                                <td><span className="badge badge-success">Discharged</span></td>
                            </tr>
                            <tr>
                                <td>PT-50112</td>
                                <td>Cholecystectomy</td>
                                <td>Dr. Adams</td>
                                <td>2026-07-25</td>
                                <td><span className="badge badge-warning">In Ward</span></td>
                            </tr>
                            <tr>
                                <td>PT-89221</td>
                                <td>Hernia Repair</td>
                                <td>Dr. Smith</td>
                                <td>2026-07-24</td>
                                <td><span className="badge badge-info">Follow-up Due</span></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

export default Dashboard;