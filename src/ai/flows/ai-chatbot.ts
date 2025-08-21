// Doubt solving chatbot flow.
'use server';

/**
 * @fileOverview An AI chatbot for doubt solving.
 *
 * - doubtSolvingAiChatbot - A function that handles the doubt solving process.
 * - DoubtSolvingAiChatbotInput - The input type for the doubtSolvingAiChatbot function.
 * - DoubtSolvingAiChatbotOutput - The return type for the doubtSolvingAiChatbot function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DoubtSolvingAiChatbotInputSchema = z.object({
  question: z.string().describe('The question the student is asking.'),
  studyMaterial: z.string().describe('The study material the question is about.'),
});
export type DoubtSolvingAiChatbotInput = z.infer<typeof DoubtSolvingAiChatbotInputSchema>;

const DoubtSolvingAiChatbotOutputSchema = z.object({
  answer: z.string().describe('The answer to the question.'),
});
export type DoubtSolvingAiChatbotOutput = z.infer<typeof DoubtSolvingAiChatbotOutputSchema>;

export async function doubtSolvingAiChatbot(input: DoubtSolvingAiChatbotInput): Promise<DoubtSolvingAiChatbotOutput> {
  return doubtSolvingAiChatbotFlow(input);
}

const prompt = ai.definePrompt({
  name: 'doubtSolvingAiChatbotPrompt',
  input: {schema: DoubtSolvingAiChatbotInputSchema},
  output: {schema: DoubtSolvingAiChatbotOutputSchema},
  prompt: `You are a helpful AI chatbot that answers questions about study material.

  Study Material: {{{studyMaterial}}}

  Question: {{{question}}}

  Answer: `,
});

const doubtSolvingAiChatbotFlow = ai.defineFlow(
  {
    name: 'doubtSolvingAiChatbotFlow',
    inputSchema: DoubtSolvingAiChatbotInputSchema,
    outputSchema: DoubtSolvingAiChatbotOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
