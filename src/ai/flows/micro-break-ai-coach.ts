'use server';
/**
 * @fileOverview Provides personalized encouragement and mindfulness prompts during micro-breaks.
 *
 * - generateMicrobreakEncouragement - A function that generates personalized encouragement.
 * - MicrobreakEncouragementInput - The input type for the generateMicrobreakEncouragement function.
 * - MicrobreakEncouragementOutput - The return type for the generateMicrobreakEncouragement function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MicrobreakEncouragementInputSchema = z.object({
  studentName: z.string().describe('The name of the student.'),
  subject: z.string().describe('The subject the student is studying.'),
  currentMood: z.string().describe('The current mood of the student.'),
});
export type MicrobreakEncouragementInput = z.infer<typeof MicrobreakEncouragementInputSchema>;

const MicrobreakEncouragementOutputSchema = z.object({
  encouragementMessage: z.string().describe('A personalized encouragement message for the student.'),
});
export type MicrobreakEncouragementOutput = z.infer<typeof MicrobreakEncouragementOutputSchema>;

export async function generateMicrobreakEncouragement(
  input: MicrobreakEncouragementInput
): Promise<MicrobreakEncouragementOutput> {
  return microbreakEncouragementFlow(input);
}

const prompt = ai.definePrompt({
  name: 'microbreakEncouragementPrompt',
  input: {schema: MicrobreakEncouragementInputSchema},
  output: {schema: MicrobreakEncouragementOutputSchema},
  prompt: `You are a supportive AI coach designed to provide students with personalized encouragement during their micro-breaks.

  Student Name: {{{studentName}}}
  Subject: {{{subject}}}
  Current Mood: {{{currentMood}}}

  Generate a brief, uplifting message to help the student recharge and stay motivated in their studies. Focus on mindfulness and positivity.`,
});

const microbreakEncouragementFlow = ai.defineFlow(
  {
    name: 'microbreakEncouragementFlow',
    inputSchema: MicrobreakEncouragementInputSchema,
    outputSchema: MicrobreakEncouragementOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
