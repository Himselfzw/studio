'use server';
/**
 * @fileOverview Bespoke Design Inspiration Flow
 * 
 * This flow takes a user's brief idea and generates an "Architectural Vision" 
 * description and an accompanying inspiration image using Gemini and Imagen.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const InspirationInputSchema = z.object({
  brief: z.string().describe('A short description of the jewellery piece the user imagines.'),
});

const InspirationOutputSchema = z.object({
  visionText: z.string().describe('A poetic, architectural description of the design concept.'),
  imageUrl: z.string().describe('Data URI of the generated inspiration image.'),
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
    // 1. Generate the architectural description
    const textResponse = await ai.generate({
      prompt: `You are an architectural jewellery designer at Yaso, a Zimbabwean-owned studio. 
      The user has provided this brief: "${input.brief}".
      
      Create a poetic, high-end architectural vision for this piece. Focus on materials (18K gold, gems), 
      fluidity, and Zimbabwean heritage. Keep it under 100 words.`,
    });

    const visionText = textResponse.text;

    // 2. Generate an inspiration image
    const imageResponse = await ai.generate({
      model: 'googleai/imagen-4.0-fast-generate-001',
      prompt: `High-end architectural jewellery editorial photography. A single piece of jewellery: ${visionText}. 
      Luxury black background, dramatic lighting, 8k resolution, Zimbabwean craft aesthetic.`,
    });

    return {
      visionText,
      imageUrl: imageResponse.media?.url || '',
    };
  }
);
