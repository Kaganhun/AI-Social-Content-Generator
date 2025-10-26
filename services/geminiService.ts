
import { GoogleGenAI, Type } from "@google/genai";
import { Tone, GeneratedPosts, AspectRatio } from './types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

const responseSchema = {
    type: Type.OBJECT,
    properties: {
        linkedin: {
            type: Type.OBJECT,
            properties: {
                text: { type: Type.STRING, description: "Post content for LinkedIn." },
                imagePrompt: { type: Type.STRING, description: "A concise prompt for generating an image for the LinkedIn post." },
            },
            required: ["text", "imagePrompt"],
        },
        twitter: {
            type: Type.OBJECT,
            properties: {
                text: { type: Type.STRING, description: "Post content for X/Twitter, keeping it short and punchy." },
                imagePrompt: { type: Type.STRING, description: "A concise prompt for generating an image for the X/Twitter post." },
            },
             required: ["text", "imagePrompt"],
        },
        instagram: {
            type: Type.OBJECT,
            properties: {
                text: { type: Type.STRING, description: "Post content for Instagram, including relevant hashtags." },
                imagePrompt: { type: Type.STRING, description: "A concise prompt for generating an image for the Instagram post." },
            },
             required: ["text", "imagePrompt"],
        },
    },
    required: ["linkedin", "twitter", "instagram"],
};

export async function generateSocialPosts(idea: string, tone: Tone): Promise<GeneratedPosts> {
  const prompt = `
    You are an expert social media manager. Based on the following idea and desired tone, generate content for LinkedIn, Twitter/X, and Instagram.

    Idea: "${idea}"
    Tone: "${tone}"

    For each platform, provide:
    1. The post text, tailored to the platform's style and audience. For Instagram, include 3-5 relevant hashtags. For Twitter, keep it concise. For LinkedIn, make it more professional and detailed.
    2. A concise, descriptive prompt for an AI image generator to create a visually appealing and relevant image for the post. The image prompt should be a simple sentence describing a scene.

    Return the response as a single JSON object that adheres to the provided schema. Do not include markdown formatting like \`\`\`json.
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-pro',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: responseSchema,
    },
  });

  try {
    const jsonText = response.text.trim();
    const parsed = JSON.parse(jsonText);
    return parsed as GeneratedPosts;
  } catch(e) {
    console.error("Failed to parse JSON response:", response.text);
    throw new Error("Received an invalid format from the text generation API.");
  }
}

export async function generateImage(prompt: string, aspectRatio: AspectRatio): Promise<string> {
    const response = await ai.models.generateImages({
        model: 'imagen-4.0-generate-001',
        prompt: `${prompt}, high quality, photorealistic`,
        config: {
          numberOfImages: 1,
          outputMimeType: 'image/jpeg',
          aspectRatio: aspectRatio,
        },
    });

    const base64ImageBytes = response.generatedImages[0].image.imageBytes;
    if (!base64ImageBytes) {
      throw new Error("Image generation failed, no image bytes returned.");
    }
    return `data:image/jpeg;base64,${base64ImageBytes}`;
}
