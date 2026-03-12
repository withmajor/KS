
import { GoogleGenAI, Type } from "@google/genai";
import { ReportSection } from '../types';

// Initialize the GoogleGenAI client. It will automatically use the API_KEY 
// from the process.env environment variable.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const reportSchema = {
    type: Type.ARRAY,
    items: {
      type: Type.OBJECT,
      properties: {
        title: {
          type: Type.STRING,
          description: 'The title of the inspection section (e.g., "Appearance Inspection", "Dimension Inspection").'
        },
        items: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: {
                type: Type.STRING,
                description: 'A unique identifier for the check item, e.g., "appearance-bubble".'
              },
              checkItem: {
                type: Type.STRING,
                description: 'The specific item being inspected (e.g., "Bubbles", "Scratches", "Thickness").'
              },
              standard: {
                type: Type.STRING,
                description: 'The quality standard or requirement (e.g., "No defects", "5.0 ± 0.2 mm").'
              },
            },
            required: ["id", "checkItem", "standard"],
          }
        }
      },
      required: ["title", "items"],
    }
};

export const generateReportTemplate = async (reportType: string, date: string): Promise<ReportSection[]> => {
  const prompt = `
    You are a quality control system for a glass manufacturing company.
    Generate a standard KS inspection report template in JSON format for "${reportType}" dated ${date}.
    The report should be structured into logical sections like "외관 검사" (Appearance Inspection) and "치수 검사" (Dimension Inspection).
    Each section must contain a list of specific check items.
    Each item must have a unique ID, a description (checkItem), and the standard it must meet.
    For example, for "플로트 판유리" (Float Glass), include items like bubbles, scratches, and thickness measurements.
    The output must strictly conform to the provided JSON schema.
  `;

  try {
    const response = await ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: reportSchema,
        },
    });

    const jsonText = response.text;
    if (!jsonText) {
      throw new Error("API returned an empty response.");
    }

    const parsedData = JSON.parse(jsonText);
    
    // Add runtime fields to the parsed data
    const enhancedData = parsedData.map((section: any) => ({
      ...section,
      items: section.items.map((item: any) => ({
        ...item,
        measuredValue: '',
        result: 'PENDING',
      })),
    }));

    return enhancedData as ReportSection[];

  } catch (error) {
    console.error("Error generating report template:", error);
    // Return a fallback structure on error
    return [
      {
        title: "Error",
        items: [
          { id: "error-1", checkItem: "Failed to generate report", standard: "N/A", measuredValue: "See console for details", result: "FAIL" }
        ]
      }
    ];
  }
};