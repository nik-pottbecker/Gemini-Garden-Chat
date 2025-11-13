
import { GoogleGenAI, Chat } from "@google/genai";

// Ensure the API key is available
if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
const chatModel = 'gemini-2.5-flash';
const visionModel = 'gemini-2.5-flash';

let chat: Chat | null = null;

function getChatInstance(): Chat {
    if (!chat) {
        chat = ai.chats.create({
            model: chatModel,
            history: [],
        });
    }
    return chat;
}

export const runChat = async (prompt: string) => {
    try {
        const chatInstance = getChatInstance();
        const response = await chatInstance.sendMessage({ message: prompt });
        return response.text;
    } catch (error) {
        console.error("Error in runChat:", error);
        return "Sorry, I encountered an error. Please try again.";
    }
};

const fileToBase64 = (file: File): Promise<string> =>
    new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => {
            if (typeof reader.result === 'string') {
                resolve(reader.result.split(',')[1]);
            } else {
                reject(new Error('Failed to read file as base64'));
            }
        };
        reader.onerror = (error) => reject(error);
    });

export const analyzeImage = async (imageFile: File): Promise<string> => {
    try {
        const base64Image = await fileToBase64(imageFile);
        const imagePart = {
            inlineData: {
                mimeType: imageFile.type,
                data: base64Image,
            },
        };

        const textPart = {
            text: "Identify this plant. Provide its common and scientific names. Then, give detailed care instructions including watering, sunlight, soil, temperature, humidity, and fertilizer needs. Finally, mention any common pests or diseases to watch out for.",
        };

        const response = await ai.models.generateContent({
            model: visionModel,
            contents: { parts: [imagePart, textPart] },
        });

        return response.text;
    } catch (error) {
        console.error("Error analyzing image:", error);
        return "I'm sorry, I couldn't analyze the image. Please make sure it's a clear photo of a plant and try again.";
    }
};
