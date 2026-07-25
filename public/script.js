// DOM Element

const btnNewCase = document.getElementById('btn-new-case');
const btnViewAllCases = document.getElementById('btn-view-all-cases');
const btnCancel = document.getElementById('btn-cancel');
const btnReset = document.getElementById('btn-reset');
const caseFormContainer = document.getElementById('case-form-container');
const caseForm = document.getElementById('case-form');
const casesTable = document.getElementById('cases-table')
const aiSummaryPanel = document.getElementById('ai-summary');
const summaryContent = document.getElementById('summary-content');
const btnCloseSummary = document.getElementById('btn-close-summary');


// mock data (will be replaced with real API calls later)

let cases = [
    { id: 'C-001', diagnosis: 'Glioblastoma', procedure: 'Creniotomy', status: 'Post-Op' },
    { id: 'C-002', diagnosis: 'Meningioma', procedure: 'Resection', status: 'Follow-Up' }
];

// dashboard initializing

function initDashboard() {
    renderCases();
    setupEventListeners()
}

// render cases

function renderCases() {
    casesTable.innerHTML = '';
    cases.forEach(c => {
        const row = document.createElement('tr');
        row.innerHTML = `
      <td>${c.id}</td>
      <td>${c.diagnosis}</td>
      <td>${c.procedure}</td>
      <td>${c.status}</td>
    `;
        casesTable.appendChild(row);
    });
}


// Event Listeners 
function setupEventListeners() {
    // Toggle Form 
    btnNewCase.addEventListener('click', () => {
        caseFormContainer.classList.remove('hidden');
    });

    btnCancel.addEventListener('click', () => {
        caseFormContainer.classList.add('hidden');
    });

    // Form Submission 
    caseForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const newCase = {
            id: `C-${String(cases.length + 1).padStart(3, '0')}`,
            diagnosis: document.getElementById('diagnosis').value,
            procedure: document.getElementById('procedure').value,
            status: 'Pre-Op'
        };

        cases.push(newCase);
        renderCases();
        caseForm.reset();
        caseFormContainer.classList.add('hidden');
        simulateAISummary(newCase);
    });
    // close AI Summary

    btnCloseSummary.addEventListener('click', () => {
        aiSummaryPanel.classList.add('hidden');
    });
}

// Simulate AI Summary

function simulateAISummary(surgicalCase) {
    const summary = ` 

    <h3>Case ${surgicalCase.id}</h3> 
    <p><strong>Diagnosis:</strong> ${surgicalCase.diagnosis}</p> 
    <p><strong>Recommended Follow-Up:</strong> 3 months</p> 
    <p><strong>Key Risks:</strong> High-grade tumor, monitor for recurrence.</p> 
  `;
    summaryContent.innerHTML = summary;
    aiSummaryPanel.classList.remove('hidden');
}


// Initialize Dashboard on Load
initDashboard();