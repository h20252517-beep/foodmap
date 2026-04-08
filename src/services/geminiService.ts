import { GoogleGenAI, Type } from "@google/genai";
import { Restaurant, RecommendationParams } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function getRestaurantRecommendations(params: RecommendationParams): Promise<Restaurant[]> {
  const { location, cuisine, mood, priceRange } = params;

  const prompt = `
    Recommend 5 restaurants based on the following criteria:
    Location: ${location || "Anywhere in Korea (popular spots)"}
    Cuisine: ${cuisine || "Any"}
    Mood/Vibe: ${mood || "Any"}
    Price Range: ${priceRange || "Any"}

    Please provide realistic restaurant data. For image URLs, use https://picsum.photos/seed/{restaurantName}/800/600.
    The response should be in Korean.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              name: { type: Type.STRING },
              cuisine: { type: Type.STRING },
              description: { type: Type.STRING },
              rating: { type: Type.NUMBER },
              priceRange: { type: Type.STRING },
              address: { type: Type.STRING },
              recommendedMenu: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              mood: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              imageUrl: { type: Type.STRING }
            },
            required: ["id", "name", "cuisine", "description", "rating", "priceRange", "address", "recommendedMenu", "mood", "imageUrl"]
          }
        }
      }
    });

    const text = response.text;
    if (!text) return [];
    
    return JSON.parse(text);
  } catch (error) {
    console.error("Gemini API Error:", error);
    return [];
  }
}
