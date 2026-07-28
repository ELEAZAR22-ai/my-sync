// src/components/CaseTable.jsx
import React, { useState, useEffect } from 'react';
import './CaseTable.css';

function CaseTable() {
    const [cases, setCases] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState('All');
    const [isLoading, setIsLoading] = useState(true);

    // Fetch data from PHP backend when the component mounts
    useEffect(() => {
        const fetchRecords = async () => {
            try {
                const response = await fetch('http://localhost/api/fetch_cases.php');
                const data = await response.json();

                if (data.error) {
                    console.error("Database Error:", data.error);
                } else {
                    setCases(data);
                }
            } catch (error) {
                console.error("Failed to fetch cases:", error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchRecords();
    }, []);

    // The filtering logic now uses the live 'cases' state instead of mock data
    const filteredCases = cases.filter((clinicalCase) => {
        const matchesSearch = clinicalCase.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
            clinicalCase.procedure.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = filterStatus === 'All' || clinicalCase.status === filterStatus;

        return matchesSearch && matchesStatus;
    });

    // Helper function to assign badge colors based on status
    const getStatusBadge = (status) => {
        switch (status) {
            case 'Discharged': return 'badge-success';
            case 'In Ward': return 'badge-warning';
            case 'Follow-up Due': return 'badge-info';
            default: return 'badge-default';
        }
    };

    if (isLoading) {
        return (
            <div className="case-table-wrapper">
                <div className="table-header-section">
                    <h2>Complete Surgical Records</h2>
                    <p>Search and filter patient history across the clinical database.</p>
                </div>

                <div className="glass-card full-table-card">
                    <div className="loading-state">Loading surgical records...</div>
                </div>
            </div>
        );
    }

    return (
        <div className="case-table-wrapper">
            <div className="table-header-section">
                <h2>Complete Surgical Records</h2>
                <p>Search and filter patient history across the clinical database.</p>
            </div>

            <div className="glass-card full-table-card">
                {/* Search and Filter Controls */}
                <div className="table-controls">
                    <input
                        type="text"
                        placeholder="🔍 Search by Patient ID or Procedure..."
                        className="search-input"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />

                    <select
                        className="status-filter"
                        value={filterStatus}
                        onChange={(e) => setFilterStatus(e.target.value)}
                    >
                        <option value="All">All Statuses</option>
                        <option value="In Ward">In Ward</option>
                        <option value="Discharged">Discharged</option>
                        <option value="Follow-up Due">Follow-up Due</option>
                    </select>
                </div>

                {/* The Data Table */}
                <div className="table-responsive">
                    <table className="clinical-table">
                        <thead>
                            <tr>
                                <th>Patient ID</th>
                                <th>Procedure</th>
                                <th>Lead Surgeon</th>
                                <th>Surgery Date</th>
                                <th>Current Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredCases.length > 0 ? (
                                filteredCases.map((c, index) => (
                                    <tr key={index}>
                                        <td className="font-bold">{c.patient_id}</td>
                                        <td>{c.procedure_type}</td>
                                        <td>{c.surgeon}</td>
                                        <td>{c.surgery_date}</td>
                                        <td>{c.status}</td>
                                        <td>
                                            <span className={`badge ${getStatusBadge(c.status)}`}>
                                                {c.status}
                                            </span>
                                        </td>
                                        <td>
                                            <button className="btn-text">View Details</button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="6" className="no-results">
                                        No surgical records match your search criteria.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

export default CaseTable;