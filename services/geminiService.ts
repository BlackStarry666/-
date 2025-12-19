
import { GoogleGenAI, Type } from "@google/genai";
import { MirrorType, OracleResponse } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getOracleReading = async (
  base64Image: string,
  mirrorType: MirrorType
): Promise<OracleResponse> => {
  const model = 'gemini-3-flash-preview';
  
  const prompt = `
    You are an ancient Oracle residing within a ${mirrorType.toLowerCase()} mirror. 
    Analyze the person gazing into the mirror. 
    Based on their appearance and the historical context of the mirror, 
    reveal their "ancient soul" persona from Chinese history (e.g., a General from the Warring States, a Poet from the Tang Dynasty, a Merchant from the Silk Road).
    
    Provide a response in JSON format with:
    - character: Their ancient title or identity.
    - era: The historical dynasty or period.
    - prophecy: A short, poetic, and mysterious message about their destiny or personality.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: [
        {
          parts: [
            { text: prompt },
            {
              inlineData: {
                mimeType: "image/jpeg",
                data: base64Image
              }
            }
          ]
        }
      ],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            character: { type: Type.STRING },
            era: { type: Type.STRING },
            prophecy: { type: Type.STRING }
          },
          required: ["character", "era", "prophecy"]
        }
      }
    });

    const result = JSON.parse(response.text || '{}');
    return result as OracleResponse;
  } catch (error) {
    console.error("Oracle failed to speak:", error);
    throw error;
  }
};
