import { GoogleGenAI as SchedulingEngine } from "@google/genai";
import { SERVICES } from "../constants";

export class SchedulingService {
  async getSchedulingAdvice(message: string, history: { role: string, content: string }[]) {
    const engine = new SchedulingEngine({ apiKey: import.meta.env.VITE_API_KEY });
    
    try {
      const serviceContext = SERVICES.map(s => `${s.name}: $${s.price} (${s.duration}min)`).join(', ');
      
      const systemInstruction = `
        You are SyncroBook's scheduling assistant. Help users find the right service and prepare for their booking.
        Available services: ${serviceContext}.
        Be professional, concise, and helpful. 
        If asked for pricing, explain the options.
        If asked for recommendations, suggest based on user needs.
        Keep responses under 3 sentences unless complex.
      `;

      const contents = [
        ...history.map(h => ({ 
          role: h.role === 'user' ? 'user' : 'model', 
          parts: [{ text: h.content }] 
        })),
        { role: 'user', parts: [{ text: message }] }
      ];

      const response = await engine.models.generateContent({
        model: 'scheduling-assistant-v3',
        contents,
        config: {
          systemInstruction,
          temperature: 0.7,
        }
      });

      return response.text || "I'm sorry, I couldn't process that. How can I help with your booking?";
    } catch (error) {
      console.error("Scheduling service error:", error);
      return "I'm having trouble connecting. Please try booking manually or check back later.";
    }
  }
}

export const scheduler = new SchedulingService();
