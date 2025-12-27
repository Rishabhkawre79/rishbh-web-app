
import { GoogleGenAI } from "@google/genai";

// Standardizing initialization to use process.env.API_KEY directly as required by the guidelines
const getAI = () => {
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

export const improveProfileBio = async (bio: string, major: string): Promise<string> => {
  const ai = getAI();
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Improve the following professional bio for a student networking app. The student is a ${major} major. Bio: "${bio}". Keep it concise and impactful.`,
    });
    // Accessing .text as a property as specified in the SDK guidelines
    return response.text?.trim() || bio;
  } catch (error) {
    console.error('Error improving bio:', error);
    return bio;
  }
};

export const draftNetworkingMessage = async (recipientName: string, recipientMajor: string): Promise<string> => {
  const ai = getAI();
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Draft a friendly, professional 2-sentence networking request message for a student named ${recipientName} who majors in ${recipientMajor}. The sender is a fellow student looking to connect for potential collaboration.`,
    });
    // Accessing .text as a property as specified in the SDK guidelines
    return response.text?.trim() || `Hi ${recipientName}, I saw your profile and would love to connect and discuss our common interests!`;
  } catch (error) {
    console.error('Error drafting message:', error);
    return `Hi ${recipientName}, I'd love to connect!`;
  }
};
