// src/components/Dashboard.jsx
import React, { useState, useEffect } from 'react';
import './Dashboard.css';

function Dashboard({ setView }) {
    const [cases, setCases] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                // UPDATE THIS URL to match your exact local PHP server path
                const response = await fetch('http://localhost/api/fetch_cases.php');
                const data = await response.json();

                if (!data.error) {
                    setCases(data);
                }
            } catch (error) {
                console.error("Dashboard DB Connection Error:", error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchDashboardData();
    }, []);

    // Dynamically calculate stats based on real database records
    const totalSurgeries = cases.length;
    const pendingFollowUps = cases.filter(c => c.status === 'Follow-up Due').length;
    const activeInWard = cases.filter(c => c.status === 'In Ward').length;

    return (
        <div className="dashboard-wrapper">
            <div className="dashboard-header">
                <h2>Clinical Overview</h2>
                <p>Live metrics and recent surgical records from the database.</p>
            </div>

            <div className="stats-grid">
                <div className="glass-card stat-card">
                    <h3>Total Surgeries</h3>
                    <p className="stat-number">{isLoading ? '...' : totalSurgeries}</p>
                </div>
                <div className="glass-card stat-card">
                    <h3>Pending Follow-ups</h3>
                    <p className="stat-number alert">{isLoading ? '...' : pendingFollowUps}</p>
                </div>
                <div className="glass-card stat-card">
                    <h3>Active In Ward</h3>
                    <p className="stat-number">{isLoading ? '...' : activeInWard}</p>
                </div>
            </div>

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
                            {isLoading ? (
                                <tr><td colSpan="5" style={{ textAlign: 'center' }}>Loading records...</td></tr>
                            ) : cases.length > 0 ? (
                                cases.slice(0, 5).map((c, index) => ( // Only show the 5 most recent
                                    <tr key={index}>
                                        <td>{c.id}</td>
                                        <td>{c.procedure}</td>
                                        <td>{c.surgeon}</td>
                                        <td>{c.date}</td>
                                        <td><span className={`badge badge-${c.status === 'Discharged' ? 'success' : c.status === 'In Ward' ? 'warning' : 'info'}`}>{c.status}</span></td>
                                    </tr>
                                ))
                            ) : (
                                <tr><td colSpan="5" style={{ textAlign: 'center' }}>No records found in the database.</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

export default Dashboard;