import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY || '';

// Initialize the client
const ai = new GoogleGenAI({ apiKey: API_KEY });

// The specific model requested: Nano Banana (gemini-2.5-flash-image)
const MODEL_NAME = 'gemini-2.5-flash-image';

export const generatePortrait = async (
  base64Image: string,
  prompt: string
): Promise<string> => {
  if (!API_KEY) {
    throw new Error("API Key is missing. Please check your environment variables.");
  }

  // Remove header if present (e.g., "data:image/jpeg;base64,")
  const cleanBase64 = base64Image.split(',')[1] || base64Image;

  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: 'image/jpeg', // Assuming jpeg for simplicity, or detect from upload
              data: cleanBase64,
            },
          },
          {
            text: `${prompt} \n\nEnsure the output is a high-quality image. Maintain facial identity strict adherence.`,
          },
        ],
      },
      config: {
        // Nano Banana models do not support responseMimeType or responseSchema
        // Using imageConfig for aspect ratio. 3:4 is good for portraits.
        imageConfig: {
            aspectRatio: "3:4", 
        }
      },
    });

    // Parse the response to find the image part
    if (response.candidates && response.candidates.length > 0) {
        const content = response.candidates[0].content;
        if (content && content.parts) {
            for (const part of content.parts) {
                if (part.inlineData && part.inlineData.data) {
                    // Return the constructed data URI
                    return `data:image/png;base64,${part.inlineData.data}`;
                }
            }
        }
    }
    
    throw new Error("No image data found in response");

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};
