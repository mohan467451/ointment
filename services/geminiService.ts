
import { GoogleGenAI, Type } from "@google/genai";
import { AIAnalysis, Sentiment } from "../types";

export const analyzeReview = async (productName: string, content: string): Promise<AIAnalysis> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `Analyze the following product review for "${productName}": "${content}". 
    Evaluate the overall sentiment (Good or Bad), provide a numerical rating from 1 to 5 based on the text (where 1 is very negative and 5 is very positive), and a brief one-sentence summary of the main point.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            sentiment: {
              type: Type.STRING,
              enum: ["Good", "Bad"],
              description: "The overall sentiment of the review.",
            },
            rating: {
              type: Type.NUMBER,
              description: "The verified rating from 1 to 5 based on content.",
            },
            summary: {
              type: Type.STRING,
              description: "A short summary of the review's core sentiment.",
            },
          },
          required: ["sentiment", "rating", "summary"],
        },
      },
    });

    const result = JSON.parse(response.text || '{}');
    
    return {
      sentiment: result.sentiment === "Good" ? Sentiment.GOOD : Sentiment.BAD,
      rating: Math.max(1, Math.min(5, result.rating || 3)),
      summary: result.summary || "Analysis complete.",
    };
  } catch (error) {
    console.error("AI Analysis failed:", error);
    // Fallback logic
    return {
      sentiment: Sentiment.GOOD,
      rating: 3,
      summary: "Default analysis due to service interruption."
    };
  }
};
