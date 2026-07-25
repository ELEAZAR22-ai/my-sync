
// Simulated API service 

import axios from 'axios';

const BACKEND_BASE_URL = "http://127.0.0.1:8000";

export const fetchcases = async () => {
  const response = await axios.get(`${BACKEND_BASE_URL}/api/cases`);
  return response.data;
};

 
export const fetchSummary = async (caseData) =>{
  const response = await axios.post(
     `${BACKEND_BASE_URL}/api/ai/summarize`,
     {
      diagnosis: caseData.diagnosis,
      procedure: caseData.procedure,
      complications: caseData.complications,
      caseId: caseData.id,
      patientId: caseData.patientId
     }
  );

  return response.data.summary;
};

