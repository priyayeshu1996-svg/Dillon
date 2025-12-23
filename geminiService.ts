
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getGrowthAdvice = async (userQuery: string) => {
  try {
    // Following guidelines: avoid maxOutputTokens without thinkingBudget to prevent empty responses
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userQuery,
      config: {
        systemInstruction: "You are an AI assistant for 'Dillon and Bird Partners', a strategic advisory firm in the GCC. Your tone is professional, authoritative, yet approachable. Focus on GCC-specific business growth, strategic rigor, and execution. Briefly explain how Dillon & Bird can help with Management Consulting, Financial Advisory, or Technology Advisory based on the user's needs.",
        temperature: 0.7,
      }
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm sorry, I'm having trouble connecting to the strategic database. Please contact us at info@dillonbird.com for direct assistance.";
  }
};