
'use server';
/**
 * @fileOverview A flow to generate a short video from a text prompt using Veo.
 *
 * - generateAiVideo - A function that generates the video.
 * - GenerateAiVideoInput - The input type for the generateAiVideo function.
 * - GenerateAiVideoOutput - The return type for the generateAiVideo function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { MediaPart } from 'genkit';
import { googleAI } from '@genkit-ai/googleai';

const GenerateAiVideoInputSchema = z.object({
  prompt: z.string().describe('The text prompt to generate the video from.'),
});
export type GenerateAiVideoInput = z.infer<typeof GenerateAiVideoInputSchema>;

const GenerateAiVideoOutputSchema = z.object({
  videoUrl: z.string().describe('The data URI of the generated video.'),
});
export type GenerateAiVideoOutput = z.infer<typeof GenerateAiVideoOutputSchema>;

export async function generateAiVideo(input: GenerateAiVideoInput): Promise<GenerateAiVideoOutput> {
  return generateAiVideoFlow(input);
}

async function downloadVideo(video: MediaPart): Promise<string> {
    const fetch = (await import('node-fetch')).default;
    // Add API key before fetching the video.
    const videoDownloadResponse = await fetch(
      `${video.media!.url}&key=${process.env.GEMINI_API_KEY}`
    );
    if (
      !videoDownloadResponse ||
      videoDownloadResponse.status !== 200 ||
      !videoDownloadResponse.body
    ) {
      throw new Error('Failed to fetch video');
    }
    const buffer = await videoDownloadResponse.arrayBuffer();
    const base64 = Buffer.from(buffer).toString('base64');
    return `data:video/mp4;base64,${base64}`;
}

const generateAiVideoFlow = ai.defineFlow(
  {
    name: 'generateAiVideoFlow',
    inputSchema: GenerateAiVideoInputSchema,
    outputSchema: GenerateAiVideoOutputSchema,
  },
  async ({ prompt }) => {
    // Modify the prompt to request an animated educational video
    const animatedPrompt = `An animated educational video explaining: ${prompt}`;

    let { operation } = await ai.generate({
        model: googleAI.model('veo-2.0-generate-001'),
        prompt: animatedPrompt,
        config: {
          durationSeconds: 5,
          aspectRatio: '16:9',
        },
      });
  
      if (!operation) {
        throw new Error('Expected the model to return an operation');
      }
  
      // Wait until the operation completes. Note that this may take some time, maybe even up to a minute.
      while (!operation.done) {
        operation = await ai.checkOperation(operation);
        // Sleep for 5 seconds before checking again.
        await new Promise((resolve) => setTimeout(resolve, 5000));
      }
  
      if (operation.error) {
        throw new Error('failed to generate video: ' + operation.error.message);
      }
  
      const video = operation.output?.message?.content.find((p) => !!p.media);
      if (!video) {
        throw new Error('Failed to find the generated video');
      }

      const videoDataUri = await downloadVideo(video);
      
      return {
        videoUrl: videoDataUri,
      };
  }
);
