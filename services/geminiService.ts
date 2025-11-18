
import { GoogleGenAI, Modality } from "@google/genai";

// Ensure the API key is available in the environment variables
if (!process.env.API_KEY) {
  // A placeholder check as the key is expected to be set in the environment.
  console.error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

export const getPoseDescription = async (poseName: string): Promise<string> => {
  try {
    const prompt = `Provide a concise and helpful description for the AcroYoga pose "${poseName}". Include key tips for the Base, Flyer, and Spotter. Use markdown for formatting with headings for each role.`;
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text;
  } catch (error) {
    console.error("Error generating pose description:", error);
    return "Sorry, I couldn't generate a description at this time. Please check your API key and try again.";
  }
};

export const getFlowDescription = async (flowName: string, sequence: string[]): Promise<string> => {
  try {
    const prompt = `Provide a detailed breakdown of the AcroYoga washing machine (flow) named "${flowName}". The typical sequence is: ${sequence.join(' -> ')}. Describe the key transitions and what the Base and Flyer should focus on. Use markdown for formatting.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text;
  } catch (error) {
    console.error("Error generating flow description:", error);
    return "Sorry, I couldn't generate a description at this time. Please check your API key and try again.";
  }
};

export const generateImage = async (prompt: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: prompt }],
      },
      config: {
          responseModalities: [Modality.IMAGE],
      },
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        const base64ImageBytes: string = part.inlineData.data;
        return `data:image/png;base64,${base64ImageBytes}`;
      }
    }
    throw new Error("No image data found in response.");

  } catch (error) {
    console.error("Error generating image:", error);
    return "Error: Could not generate image.";
  }
};

export const generatePoseImage = (poseName: string): Promise<string> => {
    const prompt = `Generate an inspiring and clear photo of the AcroYoga pose named "${poseName}". The style should be vibrant, high-quality, and suitable for an instructional fitness app. Show two people performing the pose in a bright, clean environment like a yoga studio or a park.`;
    return generateImage(prompt);
};

export const generateFlowImage = (flowName: string): Promise<string> => {
    const prompt = `Generate a dynamic and inspiring photo representing the AcroYoga flow (washing machine) named "${flowName}". The image should capture a moment of transition and movement. The style should be vibrant, high-quality, and suitable for an instructional fitness app. Show two people performing the flow in a bright, clean environment.`;
    return generateImage(prompt);
};
