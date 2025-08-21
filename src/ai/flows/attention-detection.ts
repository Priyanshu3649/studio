'use server';

/**
 * @fileOverview A Genkit flow to detect user attention from a webcam frame.
 *
 * - detectUserAttention - A function that takes an image and determines if the user is attentive.
 * - AttentionDetectionInput - The input type for the detectUserAttention function.
 * - AttentionDetectionOutput - The return type for the detectUserAttention function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AttentionDetectionInputSchema = z.object({
  imageDataUri: z
    .string()
    .describe(
      "An image frame from a webcam, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type AttentionDetectionInput = z.infer<
  typeof AttentionDetectionInputSchema
>;

const AttentionDetectionOutputSchema = z.object({
  isAttentive: z
    .boolean()
    .describe('Whether or not the student appears to be attentive and focused.'),
  feedback: z
    .string()
    .describe(
      'A very short, constructive feedback message for the student. e.g., "Great focus!", "Looking away?", "Feeling drowsy? Maybe a quick stretch."'
    ),
});
export type AttentionDetectionOutput = z.infer<
  typeof AttentionDetectionOutputSchema
>;

export async function detectUserAttention(
  input: AttentionDetectionInput
): Promise<AttentionDetectionOutput> {
  return detectUserAttentionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'attentionDetectionPrompt',
  input: { schema: AttentionDetectionInputSchema },
  output: { schema: AttentionDetectionOutputSchema },
  prompt: `You are an AI expert in analyzing student focus during study sessions. Your task is to determine if the student is paying attention based on a single frame from their webcam.

Analyze the student's facial expression, eye direction, and general posture in the image provided.

- If the user is looking at the screen with neutral or positive expression, they are attentive.
- If the user is looking away, looking down (e.g., at a phone), yawning, or appears drowsy, they are not attentive.

Based on your analysis, set the 'isAttentive' boolean and provide a very brief, encouraging, or guiding feedback message.

Image: {{media url=imageDataUri}}`,
});

const detectUserAttentionFlow = ai.defineFlow(
  {
    name: 'detectUserAttentionFlow',
    inputSchema: AttentionDetectionInputSchema,
    outputSchema: AttentionDetectionOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
