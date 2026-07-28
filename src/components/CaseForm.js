// src/components/CaseForm.js
import React, { useState } from 'react';
import './CaseForm.css';

function CaseForm({ setView }) {
    // State to manage form inputs
    const [formData, setFormData] = useState({
        patientId: '',
        procedure: '',
        surgeon: '',
        date: '',
        notes: ''
    });

    // Handle input changes dynamically
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    // Handle form submission
    const handleSubmit = (e) => {
        e.preventDefault();
        // Future Phase 1: This is where we will add the fetch() call to your PHP backend
        console.log('Preparing to save new clinical record:', formData);
        alert('Surgical record saved successfully!');

        // Route back to dashboard after saving
        setView('dashboard');
    };

    return (
        <div className="case-form-wrapper">
            <div className="form-header">
                <h2>Log New Surgery</h2>
                <p>Enter patient and procedure details. Automated AI summarization will be enabled in Phase 2.</p>
            </div>

            <div className="glass-card">
                <form onSubmit={handleSubmit} className="clinical-form">

                    {/* Responsive Grid for structured data */}
                    <div className="form-grid">
                        <div className="input-group">
                            <label>Patient ID</label>
                            <input
                                type="text"
                                name="patientId"
                                value={formData.patientId}
                                onChange={handleChange}
                                required
                                placeholder="e.g. PT-10023"
                            />
                        </div>

                        <div className="input-group">
                            <label>Procedure Type</label>
                            <input
                                type="text"
                                name="procedure"
                                value={formData.procedure}
                                onChange={handleChange}
                                required
                                placeholder="e.g. Appendectomy"
                            />
                        </div>

                        <div className="input-group">
                            <label>Lead Surgeon</label>
                            <input
                                type="text"
                                name="surgeon"
                                value={formData.surgeon}
                                onChange={handleChange}
                                required
                                placeholder="Dr. Lastname"
                            />
                        </div>

                        <div className="input-group">
                            <label>Date of Surgery</label>
                            <input
                                type="date"
                                name="date"
                                value={formData.date}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    {/* Full width area for detailed clinical notes */}
                    <div className="input-group full-width">
                        <label>Clinical Notes (Pre-op & Intra-op)</label>
                        <textarea
                            name="notes"
                            value={formData.notes}
                            onChange={handleChange}
                            rows="6"
                            placeholder="Enter surgical observations, complications, or initial post-op status..."
                        ></textarea>
                    </div>

                    <div className="form-actions">
                        <button type="button" className="btn-secondary" onClick={() => setView('dashboard')}>
                            Cancel
                        </button>
                        <button type="submit" className="btn-primary">
                            Save Record
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default CaseForm;