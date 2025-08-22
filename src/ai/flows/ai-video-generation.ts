
'use server';
/**
 * @fileOverview A flow to find a relevant educational YouTube video for a given topic.
 *
 * - findYoutubeVideo - A function that finds the video.
 * - FindYoutubeVideoInput - The input type for the findYoutubeVideo function.
 * - FindYoutubeVideoOutput - The return type for the findYoutubeVideo function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const FindYoutubeVideoInputSchema = z.object({
  topic: z.string().describe('The educational topic to find a YouTube video for.'),
});
export type FindYoutubeVideoInput = z.infer<typeof FindYoutubeVideoInputSchema>;

const FindYoutubeVideoOutputSchema = z.object({
  youtubeVideoId: z.string().describe('The ID of the YouTube video found.'),
});
export type FindYoutubeVideoOutput = z.infer<typeof FindYoutubeVideoOutputSchema>;

export async function findYoutubeVideo(input: FindYoutubeVideoInput): Promise<FindYoutubeVideoOutput> {
  return findYoutubeVideoFlow(input);
}

const prompt = ai.definePrompt({
  name: 'findYoutubeVideoPrompt',
  input: { schema: FindYoutubeVideoInputSchema },
  output: { schema: FindYoutubeVideoOutputSchema },
  prompt: `You are an expert at finding educational content on YouTube. Your task is to find the best animated educational YouTube video for the given topic.

You must only return the video ID of the video. Do not return the full URL. It is crucial that you prioritize videos that are allowed to be embedded on other websites. Check for Creative Commons licenses or videos from channels known for allowing embedding.

For example, if the video URL is "https://www.youtube.com/watch?v=dQw4w9WgXcQ", you must only return "dQw4w9WgXcQ".

Topic: {{{topic}}}
`,
});


const findYoutubeVideoFlow = ai.defineFlow(
  {
    name: 'findYoutubeVideoFlow',
    inputSchema: FindYoutubeVideoInputSchema,
    outputSchema: FindYoutubeVideoOutputSchema,
  },
  async ({ topic }) => {
    const { output } = await prompt({ topic });
    return output!;
  }
);

    