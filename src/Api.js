// src/Api.js
import { GoogleGenAI } from '@google/genai';

// Initialize the SDK using the secure environment variable
const ai = new GoogleGenAI({ apiKey: process.env.REACT_APP_GEMINI_API_KEY });

/**
 * Sends clinical data to Gemini to generate standardized medical documents.
 * @param {Object} clinicalData - The raw data from the surgery form.
 * @returns {Promise<string>} - The AI-generated medical summary.
 */
export const generateClinicalDocuments = async (clinicalData) => {
  try {
    // Constructing a strict prompt to ensure Gemini acts as a medical assistant
    const prompt = `
            You are an expert medical AI assistant. 
            Based on the following surgical data, generate three distinct sections:
            1. Clinical Summary
            2. Discharge Instructions
            3. Follow-up Care Advice

            Patient ID: ${clinicalData.patientId}
            Procedure: ${clinicalData.procedure}
            Surgeon: ${clinicalData.surgeon}
            Raw Notes: ${clinicalData.notes}

            Format the output clearly using headings and bullet points. Maintain a professional, clinical tone.
        `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text;
  } catch (error) {
    console.error("Error communicating with Gemini API:", error);
    throw new Error("Failed to generate AI documents. Please try again.");
  }
};
