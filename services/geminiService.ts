import { GoogleGenAI } from "@google/genai";
import { AIWordingRequest } from '../types';

const apiKey = process.env.API_KEY || '';

// Initialize only if API key exists to avoid immediate crash, handled in UI
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export const generateWeddingWording = async (request: AIWordingRequest): Promise<string> => {
  if (!ai) {
    throw new Error("API Key is missing. Please check your configuration.");
  }

  const prompt = `
    You are an expert wedding planner and poet named "Verse".
    Please write a ${request.tone} ${request.type} text.
    
    Context:
    - Type: ${request.type}
    - Tone: ${request.tone}
    - Key Details provided by user: "${request.keyDetails}"
    ${request.recipientName ? `- Recipient: ${request.recipientName}` : ''}
    ${request.senderName ? `- Sender/Couple: ${request.senderName}` : ''}

    Keep it concise (under 100 words), elegant, and ready to be printed on a card.
    Do not include markdown formatting or quotes around the text. Just the raw text content.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text || "I couldn't generate the text this time. Please try again.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to generate wording. Please try again later.");
  }
};

export const generateCardDesign = async (description: string, style: string): Promise<string> => {
  if (!ai) {
    throw new Error("API Key is missing.");
  }

  const prompt = `
    A high-quality, professional wedding stationery card background design. 
    Style: ${style}. 
    Description: ${description}.
    The image should be a background texture or border suitable for overlaying text. 
    Do not include text in the image itself. 
    Soft, elegant lighting, paper texture.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: prompt }],
      },
      config: {
        imageConfig: {
          aspectRatio: "3:4",
          // outputMimeType not supported for this model, defaults to supported type
        }
      }
    });

    // Check for inline data in the response parts
    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
      }
    }
    
    throw new Error("No image data received.");
  } catch (error) {
    console.error("Gemini Image Gen Error:", error);
    throw new Error("Failed to generate design.");
  }
};