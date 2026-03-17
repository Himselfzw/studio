'use server';
/**
 * @fileOverview Bespoke Design Inspiration Flow
 * 
 * This flow takes a user's brief idea and generates an "Architectural Vision" 
 * description and an accompanying inspiration image using Gemini and Imagen.
 * The image is saved to Firestore to provide a "short URL" for sharing.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore, doc, setDoc } from 'firebase/firestore';
import { firebaseConfig } from '@/firebase/config';

// Server-side Firebase initialization for the flow
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);

const InspirationInputSchema = z.object({
  brief: z.string().describe('A short description of the jewellery piece the user imagines.'),
});

const InspirationOutputSchema = z.object({
  visionText: z.string().describe('A poetic, architectural description of the design concept.'),
  imageUrl: z.string().describe('Short API URL or Data URI of the generated inspiration image.'),
  mediaId: z.string().optional().describe('The ID of the saved media asset.'),
});

export type InspirationInput = z.infer<typeof InspirationInputSchema>;
export type InspirationOutput = z.infer<typeof InspirationOutputSchema>;

export async function generateInspiration(input: InspirationInput): Promise<InspirationOutput> {
  return bespokeInspirationFlow(input);
}

const bespokeInspirationFlow = ai.defineFlow(
  {
    name: 'bespokeInspirationFlow',
    inputSchema: InspirationInputSchema,
    outputSchema: InspirationOutputSchema,
  },
  async (input) => {
    try {
      // 1. Generate the architectural description with stable Gemini 1.5 Flash
      const textResponse = await ai.generate({
        prompt: `You are an architectural jewellery designer at Yaso, a Zimbabwean-owned studio. 
        The user has provided this brief: "${input.brief}".
        
        Create a poetic, high-end architectural vision for this piece. Focus on materials (18K gold, gems), 
        fluidity, and Zimbabwean heritage. Keep it under 80 words.`,
        config: {
          safetySettings: [
            { category: 'HARM_CATEGORY_HARASSMENT', threshold: 'BLOCK_NONE' },
            { category: 'HARM_CATEGORY_HATE_SPEECH', threshold: 'BLOCK_NONE' },
            { category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT', threshold: 'BLOCK_NONE' },
            { category: 'HARM_CATEGORY_DANGEROUS_CONTENT', threshold: 'BLOCK_NONE' },
          ]
        }
      });

      const visionText = textResponse.text || "An architectural marvel of Zimbabwean gold and light.";

      // 2. Generate an inspiration image using the production-ready Imagen 4 model
      const imageResponse = await ai.generate({
        model: 'googleai/imagen-4.0-fast-generate-001',
        prompt: `High-end architectural jewellery editorial photography. A single piece of jewellery: ${visionText}. 
        Luxury black background, dramatic lighting, professional macro shot, Zimbabwean craft aesthetic.`,
      });

      const base64Image = imageResponse.media?.url || '';
      const mediaId = `vision-${Date.now()}-${Math.random().toString(36).substring(7)}`;

      // 3. Save to Firestore to enable short URL generation
      if (base64Image) {
        try {
          await setDoc(doc(db, "media", mediaId), {
            fileName: `AI-Vision-${input.brief.substring(0, 20)}.png`,
            fileUrl: base64Image,
            mediaType: 'image',
            category: 'site_assets',
            usedInSection: 'Bespoke AI',
            uploadedAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
          });
        } catch (error) {
          console.error("Failed to save AI image to Firestore:", error);
        }
      }

      return {
        visionText,
        mediaId,
        imageUrl: base64Image ? `/api/media/${mediaId}` : '',
      };
    } catch (e: any) {
      console.error("AI Inspiration Flow Error:", e);
      // Throw a descriptive error that the UI can catch
      throw new Error(e.message || "The studio AI is currently occupied.");
    }
  }
);
