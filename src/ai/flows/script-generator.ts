
'use server';
/**
 * @fileOverview A flow to generate an explanatory script for a given topic.
 *
 * - generateScript - A function that generates the script.
 * - GenerateScriptInput - The input type for the generateScript function.
 * - GenerateScriptOutput - The return type for the generateScript function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateScriptInputSchema = z.object({
  topic: z.string().describe('The topic to generate a script for.'),
});
export type GenerateScriptInput = z.infer<typeof GenerateScriptInputSchema>;

const GenerateScriptOutputSchema = z.object({
  script: z.string().describe('The generated script in markdown format.'),
});
export type GenerateScriptOutput = z.infer<typeof GenerateScriptOutputSchema>;

export async function generateScript(
  input: GenerateScriptInput
): Promise<GenerateScriptOutput> {
  return generateScriptFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateScriptPrompt',
  input: { schema: GenerateScriptInputSchema },
  output: { schema: GenerateScriptOutputSchema },
  prompt: `You are an expert scriptwriter for educational content. Your task is to generate a clear, concise, and engaging script to explain the following topic.

The script should be well-structured, with an introduction, main points, and a conclusion. Use markdown for formatting (e.g., headings, bullet points).

Topic: {{{topic}}}
`,
});

const generateScriptFlow = ai.defineFlow(
  {
    name: 'generateScriptFlow',
    inputSchema: GenerateScriptInputSchema,
    outputSchema: GenerateScriptOutputSchema,
  },
  async ({ topic }) => {
    const { output } = await prompt({ topic });
    return output!;
  }
);
