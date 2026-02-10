
import { GoogleGenAI } from "@google/genai";
import { SERVICES } from "../constants";

export class GeminiService {
  async getSchedulingAdvice(message: string, history: { role: string, content: string }[]) {
    // Create instance inside the method to ensure the most up-to-date API key is used
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    try {
      const serviceContext = SERVICES.map(s => `${s.name}: $${s.price} (${s.duration}min)`).join(', ');
      
      const systemInstruction = `
        You are SyncroBook's AI Assistant. Your goal is to help users find the right service and prepare for their booking.
        Available services: ${serviceContext}.
        Be professional, concise, and helpful. 
        If a user asks for pricing, explain the options.
        If they ask for a recommendation, suggest a service based on their needs.
        Keep responses under 3 sentences unless complex.
      `;

      // Always use 'model' instead of 'assistant' for the assistant role
      const contents = [
        ...history.map(h => ({ 
          role: h.role === 'user' ? 'user' : 'model', 
          parts: [{ text: h.content }] 
        })),
        { role: 'user', parts: [{ text: message }] }
      ];

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents,
        config: {
          systemInstruction,
          temperature: 0.7,
        }
      });

      // Use the .text property directly as it is a getter
      return response.text || "I'm sorry, I couldn't process that. How can I help with your booking?";
    } catch (error) {
      console.error("Gemini Error:", error);
      return "I'm having trouble connecting to the network. Please try booking manually or check back later.";
    }
  }
}

export const gemini = new GeminiService();
