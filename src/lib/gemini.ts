import { GoogleGenAI } from "@google/genai";
import { HealthData, RiskResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function analyzeMalnutritionRisk(data: HealthData): Promise<RiskResult> {
  const prompt = `
    Analyze the following health data for malnutrition risk in a community health context.
    Data:
    - Age: ${data.age}
    - Weight: ${data.weight}kg
    - Height: ${data.height}cm
    - Gender: ${data.gender}
    - Location: ${data.location}
    - Dietary Habits: ${data.dietaryHabits}
    - Symptoms: ${data.symptoms.join(", ")}

    Provide a JSON response with the following structure:
    {
      "riskLevel": "low" | "moderate" | "high",
      "score": number (0-100),
      "recommendations": string[],
      "interventions": string[],
      "educationalResources": string[]
    }
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash-exp",
      contents: [{ parts: [{ text: prompt }] }],
      config: {
        responseMimeType: "application/json",
      },
    });

    const result = JSON.parse(response.text || "{}");
    return {
      riskLevel: result.riskLevel || 'low',
      score: result.score || 0,
      recommendations: result.recommendations || [],
      interventions: result.interventions || [],
      educationalResources: result.educationalResources || [],
    };
  } catch (error) {
    console.error("AI Analysis Error:", error);
    return {
      riskLevel: 'low',
      score: 0,
      recommendations: ["Unable to analyze at this time. Please consult a health professional."],
      interventions: [],
      educationalResources: [],
    };
  }
}
