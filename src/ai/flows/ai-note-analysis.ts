'use server';

/**
 * @fileOverview This file defines a Genkit flow for providing AI-driven feedback on note quality and structure.
 *
 * - provideAiNoteAnalysis - A function that accepts notes as input and returns feedback on their quality and structure.
 * - AiNoteAnalysisInput - The input type for the provideAiNoteAnalysis function.
 * - AiNoteAnalysisOutput - The return type for the provideAiNoteAnalysis function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiNoteAnalysisInputSchema = z.object({
  notes: z
    .string()
    .describe('The notes to be analyzed.'),
});
export type AiNoteAnalysisInput = z.infer<typeof AiNoteAnalysisInputSchema>;

const AiNoteAnalysisOutputSchema = z.object({
  feedback: z.string().describe('AI-driven feedback on the quality and structure of the notes.'),
});
export type AiNoteAnalysisOutput = z.infer<typeof AiNoteAnalysisOutputSchema>;

export async function provideAiNoteAnalysis(input: AiNoteAnalysisInput): Promise<AiNoteAnalysisOutput> {
  return aiNoteAnalysisFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiNoteAnalysisPrompt',
  input: {schema: AiNoteAnalysisInputSchema},
  output: {schema: AiNoteAnalysisOutputSchema},
  prompt: `You are an AI note-taking assistant. Please provide feedback on the quality and structure of the following notes, and suggest improvements.

Notes: {{{notes}}}`,
});

const aiNoteAnalysisFlow = ai.defineFlow(
  {
    name: 'aiNoteAnalysisFlow',
    inputSchema: AiNoteAnalysisInputSchema,
    outputSchema: AiNoteAnalysisOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
