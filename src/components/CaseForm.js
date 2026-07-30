// src/components/CaseForm.js
import React, { useState } from 'react';
import './CaseForm.css';
import { generateClinicalDocuments } from '../Api'; // Import your Gemini API function

function CaseForm({ setView }) {
    const [formData, setFormData] = useState({
        patientId: '',
        procedure: '',
        surgeon: '',
        date: '',
        notes: ''
    });
    
    const [isGenerating, setIsGenerating] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    // New Function: Trigger Gemini AI
    const handleAIFormat = async () => {
        if (!formData.notes) {
            alert("Please enter some raw clinical notes first for the AI to summarize.");
            return;
        }
        
        setIsGenerating(true);
        try {
            const formattedNotes = await generateClinicalDocuments(formData);
            // Overwrite the raw notes with the AI's professional summary
            setFormData({ ...formData, notes: formattedNotes });
        } catch (error) {
            alert("AI Generation failed. Check your API key and console.");
        } finally {
            setIsGenerating(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        try {
            // UPDATE THIS URL to match your exact local PHP server path
            const response = await fetch('http://localhost/api/save_case.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            const result = await response.json();

            if (response.ok) {
                alert('Surgical record saved to database successfully!');
                setView('dashboard');
            } else {
                alert('Database Error: ' + result.error);
            }
        } catch (error) {
            console.error('Network Error:', error);
            alert('Failed to connect to the PHP server.');
        }
    };

    return (
        <div className="case-form-wrapper">
            <div className="form-header">
                <h2>Log New Surgery</h2>
                <p>Enter details and use AI to format clinical notes.</p>
            </div>

            <div className="glass-card">
                <form onSubmit={handleSubmit} className="clinical-form">
                    <div className="form-grid">
                        <div className="input-group">
                            <label>Patient ID</label>
                            <input type="text" name="patientId" value={formData.patientId} onChange={handleChange} required />
                        </div>
                        <div className="input-group">
                            <label>Procedure Type</label>
                            <input type="text" name="procedure" value={formData.procedure} onChange={handleChange} required />
                        </div>
                        <div className="input-group">
                            <label>Lead Surgeon</label>
                            <input type="text" name="surgeon" value={formData.surgeon} onChange={handleChange} required />
                        </div>
                        <div className="input-group">
                            <label>Date of Surgery</label>
                            <input type="date" name="date" value={formData.date} onChange={handleChange} required />
                        </div>
                    </div>
                    
                    <div className="input-group full-width">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <label>Clinical Notes</label>
                            <button 
                                type="button" 
                                onClick={handleAIFormat} 
                                disabled={isGenerating}
                                style={{ background: '#11998e', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '5px', cursor: 'pointer' }}
                            >
                                {isGenerating ? '🤖 AI is typing...' : '✨ Format with AI'}
                            </button>
                        </div>
                        <textarea 
                            name="notes" 
                            value={formData.notes} 
                            onChange={handleChange} 
                            rows="10" 
                            placeholder="Enter raw notes here, then click 'Format with AI'..."
                        ></textarea>
                    </div>

                    <div className="form-actions">
                        <button type="button" className="btn-secondary" onClick={() => setView('dashboard')}>Cancel</button>
                        <button type="submit" className="btn-primary">Save to Database</button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default CaseForm;