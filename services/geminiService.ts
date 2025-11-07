
import { GoogleGenAI, Type, Chat } from "@google/genai";
import { BrandBible, Color, FontPair } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const generateTextElements = async (mission: string): Promise<{ colors: Color[]; fonts: FontPair }> => {
    const prompt = `You are an expert brand identity designer. A company has the following mission: "${mission}". Generate a complete brand identity package in JSON format. This must include:
1.  A 5-color palette. For each color, provide a creative name, the hex code, and a brief description of its intended usage.
2.  A Google Font pairing. Suggest one font for headers and one for body text. For each font, provide its name and a short rationale for why it fits the brand.`;

    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.OBJECT,
                properties: {
                    colors: {
                        type: Type.ARRAY,
                        description: "A palette of 5 colors for the brand.",
                        items: {
                            type: Type.OBJECT,
                            properties: {
                                name: { type: Type.STRING, description: "Creative name for the color." },
                                hex: { type: Type.STRING, description: "The hexadecimal code for the color, starting with #." },
                                usage: { type: Type.STRING, description: "Recommended usage for this color (e.g., primary, accent, background)." }
                            },
                            required: ["name", "hex", "usage"]
                        }
                    },
                    fonts: {
                        type: Type.OBJECT,
                        description: "Google Font pairings for headers and body text.",
                        properties: {
                            header: {
                                type: Type.OBJECT,
                                properties: {
                                    name: { type: Type.STRING, description: "The name of the Google Font for headers." },
                                    description: { type: Type.STRING, description: "Rationale for choosing this header font." }
                                }
                            },
                            body: {
                                type: Type.OBJECT,
                                properties: {
                                    name: { type: Type.STRING, description: "The name of the Google Font for body text." },
                                    description: { type: Type.STRING, description: "Rationale for choosing this body font." }
                                }
                            }
                        }
                    }
                },
                required: ["colors", "fonts"]
            },
        },
    });

    const jsonText = response.text.trim();
    return JSON.parse(jsonText);
};

export const generateImage = async (prompt: string): Promise<string> => {
    const response = await ai.models.generateImages({
        model: 'imagen-4.0-generate-001',
        prompt: prompt,
        config: {
            numberOfImages: 1,
            outputMimeType: 'image/png',
            aspectRatio: '1:1',
        },
    });

    if (response.generatedImages && response.generatedImages.length > 0) {
        const base64ImageBytes = response.generatedImages[0].image.imageBytes;
        return `data:image/png;base64,${base64ImageBytes}`;
    }
    throw new Error("Image generation failed or returned no images.");
};

export const generateBrandBible = async (mission: string): Promise<BrandBible> => {
    const primaryLogoPrompt = `A clean, modern, minimalist primary logo for a company with the mission: '${mission}'. The logo should be on a plain white background, vector style.`;
    const secondaryMark1Prompt = `A simple, clean, modern icon representing the core concept of this mission: '${mission}'. Single icon, on a plain white background, vector style.`;
    const secondaryMark2Prompt = `An abstract, geometric brand mark that evokes the feeling of this mission: '${mission}'. Minimalist design, on a plain white background, vector style.`;

    const [textElements, primaryLogo, secondaryMark1, secondaryMark2] = await Promise.all([
        generateTextElements(mission),
        generateImage(primaryLogoPrompt),
        generateImage(secondaryMark1Prompt),
        generateImage(secondaryMark2Prompt)
    ]);

    return {
        ...textElements,
        primaryLogo,
        secondaryMark1,
        secondaryMark2,
    };
};


export const createChatSession = (): Chat => {
    return ai.chats.create({
        model: 'gemini-2.5-flash',
        config: {
            systemInstruction: 'You are BrandGenius AI\'s helpful assistant. Answer user questions concisely and clearly.',
        },
    });
};

export const sendMessageToChat = async (chat: Chat, message: string): Promise<string> => {
    const response = await chat.sendMessage({ message });
    return response.text;
};
