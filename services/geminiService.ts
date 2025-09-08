import { GoogleGenAI, Modality, Type } from "@google/genai";
import type { BackgroundInput } from '../types';

// The API key is injected by the environment.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

const dataURIToPart = (uri: string) => {
    const [header, data] = uri.split(',');
    // Added a null check for safety
    const mimeType = header.match(/:(.*?);/)?.[1] ?? 'image/png';
    return { inlineData: { data, mimeType } };
};

export const generateImage = async (
  portraitImage: string,
  garmentImage: string,
  background: BackgroundInput,
  lighting: string,
  notes: string
): Promise<{ image: string }> => {
  const model = 'gemini-2.5-flash-image-preview';

  let prompt = '';
  const imageParts = [
      dataURIToPart(portraitImage), // subject
      dataURIToPart(garmentImage),  // garment
  ];

  if (background.type === 'image') {
    imageParts.push(dataURIToPart(background.value)); // background image
    prompt = `
      ROLE: You are an expert AI fashion stylist and photo editor.
      TASK: Generate a photorealistic image by seamlessly compositing a subject from a 'subject' image and a garment from a 'garment' image into the provided 'background' image.
      
      IMAGE ROLES:
      - The first image is the 'subject'.
      - The second image is the 'garment'.
      - The third image is the 'background'.

      CONSTRAINTS (NON-NEGOTIABLE):
      1.  **Identity Preservation**: The subject's face, skin tone, hair, and pose from the 'subject' image MUST be perfectly preserved. Do not alter their identity.
      2.  **Garment Fusion**: The garment from the 'garment' image MUST realistically replace the clothing on the subject. Ensure natural drape, texture, and fit.
      3.  **Background Integration**: The subject MUST be placed realistically within the 'background' image. The lighting on the subject must be adjusted to match the lighting of the background scene for a coherent final image. The lighting style should be: "${lighting}".
      4.  **Output**: Generate ONLY the final composite image. Do not output any text.
      
      ADDITIONAL NOTES FROM USER: ${notes || 'None'}
    `;
  } else { // color background
    prompt = `
      ROLE: You are an expert AI fashion stylist and photo editor.
      TASK: Generate a photorealistic image by seamlessly fusing a subject from a portrait image with a garment from another image.
      
      CONSTRAINTS (NON-NEGOTIABLE):
      1.  **Identity Preservation**: The subject's face, skin tone, hair, and pose from the 'subject' image MUST be perfectly preserved. Do not alter their identity.
      2.  **Garment Fusion**: The garment from the 'garment' image MUST realistically replace the clothing on the subject. Ensure natural drape, texture, and fit.
      3.  **Background**: The background MUST be a clean, plain, solid color: ${background.value}.
      4.  **Lighting**: The lighting MUST be coherent and match the style: "${lighting}".
      5.  **Output**: Generate ONLY the final image. Do not output any text, commentary, or feedback.
      
      ADDITIONAL NOTES FROM USER: ${notes || 'None'}
    `;
  }
  
  // FIX: The original code had a type inference issue. By creating the final `parts`
  // array here with both image and text components, TypeScript correctly infers the union type.
  const parts = [...imageParts, { text: prompt }];

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: { parts },
      config: {
          // FIX: Per SDK guidelines for this model, both IMAGE and TEXT modalities should be included
          // to handle cases where the model returns text (e.g., a safety refusal).
          responseModalities: [Modality.IMAGE, Modality.TEXT],
      },
    });

    const part = response.candidates?.[0]?.content?.parts[0];
    if (part?.inlineData) {
        const { mimeType, data } = part.inlineData;
        return { image: `data:${mimeType};base64,${data}` };
    } else {
        const textResponse = response.text?.trim();
        throw new Error(textResponse || "Model did not return an image. It may have refused the request.");
    }
  } catch (error) {
    console.error("Gemini API call failed (generateImage):", error);
    throw new Error(error instanceof Error ? error.message : "Failed to generate image.");
  }
};

export const editImage = async (
  baseImage: string,
  instruction: string
): Promise<{ image: string }> => {
    const model = 'gemini-2.5-flash-image-preview';
    const prompt = `
        ROLE: You are a precise photo editor.
        TASK: Apply the following edit to the provided image: "${instruction}".
        
        CONSTRAINTS (NON-NEGOTIABLE):
        1.  **Constrained Edit**: Only apply the specific visual change requested.
        2.  **Preserve Core Elements**: The subject's identity, pose, and the plain background MUST be retained.
        3.  **Rejection**: If the instruction attempts to change the subject, background type, or is too complex, refuse the request by responding with text explaining why.
        4.  **Output**: Generate ONLY the edited image. Do not output any text.
    `;

    try {
        const response = await ai.models.generateContent({
            model: model,
            contents: {
                parts: [
                    dataURIToPart(baseImage),
                    { text: prompt }
                ]
            },
            config: {
                // FIX: Per SDK guidelines for this model, both IMAGE and TEXT modalities should be included
                // to handle cases where the model returns text (e.g., a safety refusal).
                responseModalities: [Modality.IMAGE, Modality.TEXT]
            }
        });

        const part = response.candidates?.[0]?.content?.parts[0];
        if (part?.inlineData) {
            const { mimeType, data } = part.inlineData;
            return { image: `data:${mimeType};base64,${data}` };
        } else {
            const textResponse = response.text?.trim();
            throw new Error(textResponse || "Model did not return an edited image.");
        }
    } catch (error) {
        console.error("Gemini API call failed (editImage):", error);
        throw new Error(error instanceof Error ? error.message : "Failed to edit image.");
    }
};