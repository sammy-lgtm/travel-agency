import { GoogleGenAI, Type } from "@google/genai";
import { AIItineraryResponse, BookingFormData } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateItinerary = async (data: BookingFormData): Promise<AIItineraryResponse> => {
  const modelId = "gemini-2.5-flash";
  
  const prompt = `Create a detailed ${data.duration}-day travel itinerary for a trip to ${data.destination} for ${data.guests} people.
  Interests: ${data.interests || "General sightseeing, local food, culture"}.
  Budget level: ${data.budget || "Moderate"}.
  
  Provide a day-by-day breakdown including Morning, Afternoon, and Evening activities.
  Also include a brief summary, estimated cost per person in USD (just the number range), and a packing list.`;

  const response = await ai.models.generateContent({
    model: modelId,
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          destination: { type: Type.STRING },
          summary: { type: Type.STRING },
          estimatedCostPerPersonUSD: { type: Type.STRING },
          recommendedPacking: { 
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          itinerary: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                day: { type: Type.INTEGER },
                theme: { type: Type.STRING },
                morning: { type: Type.STRING },
                afternoon: { type: Type.STRING },
                evening: { type: Type.STRING }
              },
              required: ["day", "theme", "morning", "afternoon", "evening"]
            }
          }
        },
        required: ["destination", "summary", "itinerary", "estimatedCostPerPersonUSD", "recommendedPacking"]
      }
    }
  });

  const text = response.text;
  if (!text) {
    throw new Error("No response from AI");
  }

  return JSON.parse(text) as AIItineraryResponse;
};
